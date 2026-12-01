#!/usr/bin/env bash
set -euo pipefail
umask 027

incoming=${1:?missing release files}
release=${2:?missing release identifier}
domain="$HOME/domains/bizpath.org"
root="$domain/.codex-bizpath-production"
shared="$root/app"
release_dir="$root/releases/$release"
live="$domain/public_html"
previous="$release_dir/previous-web"
php=/opt/alt/php85/usr/bin/php

test -f "$shared/.env"
test -f "$shared/database/database.sqlite"
test -d "$shared/storage"
test -s "$incoming/web/index.html"
test -s "$incoming/web/.htaccess"
mkdir -p "$root/releases" "$root/backups"
mkdir "$release_dir"
mv "$incoming/backend" "$release_dir/app"
mv "$incoming/web" "$release_dir/web"
web="$release_dir/web"

cd "$release_dir/app"
ln -s "$shared/.env" .env
rm -rf storage
ln -s "$shared/storage" storage
export DB_DATABASE="$shared/database/database.sqlite"
"$php" /usr/local/bin/composer install --no-dev --no-interaction --prefer-dist --no-progress --optimize-autoloader

cat > "$web/gateway.php" <<'PHP'
<?php

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if ($path !== '/up' && $path !== '/api' && !str_starts_with($path, '/api/')) {
    http_response_code(404);
    exit;
}
header('X-BizPath-Release: __RELEASE__');
require dirname(__DIR__) . '/.codex-bizpath-production/releases/__RELEASE__/app/public/index.php';
PHP
sed -i "s/__RELEASE__/$release/g" "$web/gateway.php"

chmod -R a+rX "$web"

# Back up the live SQLite database using its online backup API before migrating.
sqlite3 -bail -cmd '.timeout 10000' "$DB_DATABASE" ".backup '$root/backups/$release.sqlite'"
chmod 600 "$root/backups/$release.sqlite"
"$php" artisan migrate --force --no-interaction
"$php" artisan config:cache

# The web root contains public assets only. Keep the former web root for recovery.
needs_restore=0
restore_web() {
    if (( needs_restore )); then
        if [[ -d "$live" ]]; then
            mv "$live" "$web"
        fi
        mv "$previous" "$live"
    fi
}
trap restore_web EXIT
mv "$live" "$previous"
needs_restore=1
mv "$web" "$live"

origin=https://bizpath.org
headers=$(curl --fail --silent --show-error --retry 3 --max-time 15 \
    -D - -o /dev/null "$origin/up?release=$release")
printf '%s\n' "$headers" | tr -d '\r' | grep -Fxi "X-BizPath-Release: $release"
curl --fail --silent --show-error --retry 3 --max-time 15 -o /dev/null "$origin/auth/login"
http_status=$(curl --silent --show-error --max-time 15 -H 'Accept: application/json' \
    -o /dev/null -w '%{http_code}' "$origin/api/auth/me?release=$release")
test "$http_status" = 401

if [[ -f "$live/.localized/en/contact/index.html" ]]; then
    for lang in en ar; do
        page=$(curl --fail --silent --show-error --max-time 15 "$origin/$lang/contact?release=$release")
        grep -Fq "rel=\"canonical\" href=\"$origin/$lang/contact\"" <<< "$page"
        grep -Fq 'mailto:hello@bizpath.org' <<< "$page"
    done
    http_status=$(curl --silent --show-error --max-time 15 \
        -o /dev/null -w '%{http_code}' "$origin/ar/bizpath-release-missing?release=$release")
    test "$http_status" = 404
fi

needs_restore=0
printf 'Deployed %s\n' "$release"
