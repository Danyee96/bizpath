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

cat > "$web/.htaccess" <<'APACHE'
<Files "gateway.php">
    SetHandler application/x-lsphp85
</Files>

DirectoryIndex index.html
ErrorDocument 404 /404.html
RewriteEngine On
RewriteCond %{HTTP_HOST} ^www\.bizpath\.org$ [NC]
RewriteRule ^ https://bizpath.org%{REQUEST_URI} [R=301,L]
RewriteRule ^(?:api(?:/.*)?|up)$ gateway.php [END]
RewriteRule "(^|/)\." - [F]
# Country home pages live at /<lang>/<market>/: /en/sa/, /ar/uk/, /tr/us/, /en/tr/, /en/pk/, /en/bvi/...
# Other spellings, and the earlier country-first form (/sa/en/), 301 there.
RewriteRule ^(en|ar|tr)/ksa/?$ /$1/sa/ [R=301,L]
RewriteRule ^(en|ar|tr)/gb/?$ /$1/uk/ [R=301,L]
RewriteRule ^(en|ar|tr)/vg/?$ /$1/bvi/ [R=301,L]
RewriteRule ^(?:ksa|sa)/(en|ar|tr)/?$ /$1/sa/ [R=301,L]
RewriteRule ^(?:uk|gb)/(en|ar|tr)/?$ /$1/uk/ [R=301,L]
RewriteRule ^us/(en|ar|tr)/?$ /$1/us/ [R=301,L]
RewriteRule ^pk/(en|ar|tr)/?$ /$1/pk/ [R=301,L]
RewriteRule ^(?:bvi|vg)/(en|ar|tr)/?$ /$1/bvi/ [R=301,L]
# Inner pages are shared by every market: /en/uk/services/ → /en/services/.
RewriteRule ^(en|ar|tr)/(?:sa|ksa|us|uk|gb|tr|pk|bvi|vg)/(.+)$ /$1/$2 [R=301,L]
# Earlier unprefixed URLs (/services, /about...) that Google still holds 301 to the English page
# built for the same path, so they stop serving the app shell as a duplicate of the home page.
RewriteRule ^contacts/?$ /en/contact/ [R=301,L]
RewriteCond %{DOCUMENT_ROOT}/en/$1/index.html -f
RewriteRule ^((?!(?:en|ar|tr|api)(?:/|$))[a-z0-9][a-z0-9/-]*?)/?$ /en/$1/ [R=301,L]
# Every public page is built as /<lang>/<path>/index.html for en, ar and tr (the slashless
# URL gets the server's 301 to the slash form). Anything else under /en, /ar or /tr is a real 404,
# not a soft 404 served by the app shell.
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(?:en|ar|tr)(?:/|$) - [R=404,L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} !\.[^/]+$
RewriteRule ^ index.html [END]

# Pages revalidate on every visit so a release reaches visitors at once. Fonts, photos and icons
# are cached for a year: when one changes, give the new file a new name (hero-london-v2-2560.webp),
# or returning visitors keep the old one. Vite's /assets are content-hashed and immutable
# (assets/.htaccess); social cards are regenerated in place, so they refresh daily (media/og/.htaccess).
AddCharset UTF-8 .txt .xml

<IfModule mod_headers.c>
    <FilesMatch "\.html$">
        Header set Cache-Control "no-cache"
    </FilesMatch>
    <FilesMatch "\.(?:woff2|webp|avif|png|jpe?g|gif|svg|ico)$">
        Header set Cache-Control "public, max-age=31536000"
        Header unset Expires
    </FilesMatch>
</IfModule>
APACHE
cat > "$web/assets/.htaccess" <<'APACHE'
<IfModule mod_headers.c>
    Header set Cache-Control "public, max-age=31536000, immutable"
    Header unset Expires
</IfModule>
APACHE
if [[ -d "$web/media/og" ]]; then
    cat > "$web/media/og/.htaccess" <<'APACHE'
<IfModule mod_headers.c>
    Header set Cache-Control "public, max-age=86400"
    Header unset Expires
</IfModule>
APACHE
fi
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
curl --fail --silent --show-error --retry 3 --max-time 15 -o /dev/null "$origin/en/"
curl --fail --silent --show-error --retry 3 --max-time 15 -o /dev/null "$origin/ar/contact/"
curl --fail --silent --show-error --retry 3 --max-time 15 -o /dev/null "$origin/ar/sa/"
curl --fail --silent --show-error --retry 3 --max-time 15 -o /dev/null "$origin/tr/"

# Check the canonical targets and old paths together before finalizing the release.
for legacy_path in about services contacts en/about; do
    case "$legacy_path" in
        contacts) target=/en/contact/ ;;
        en/about) target=/en/about/ ;;
        *) target="/en/$legacy_path/" ;;
    esac
    redirect=$(curl --silent --show-error --retry 3 --max-time 15 \
        -o /dev/null -w '%{http_code} %{redirect_url}' "$origin/$legacy_path")
    if [[ "$redirect" != "301 $origin$target" ]]; then
        printf 'Unexpected redirect for /%s: %s\n' "$legacy_path" "$redirect" >&2
        exit 1
    fi
done
http_status=$(curl --silent --show-error --max-time 15 -H 'Accept: application/json' \
    -o /dev/null -w '%{http_code}' "$origin/api/auth/me?release=$release")
test "$http_status" = 401

needs_restore=0
printf 'Deployed %s\n' "$release"

# Tell Bing (which also feeds ChatGPT search and Copilot), Yandex, Seznam and Naver through IndexNow
# that every page may have changed, so they recrawl now instead of on their own schedule. The key
# file ships in the site root. A failure here never fails the deploy.
indexnow_key=2aeaca9ed8cabe7afe3d4ebeb82c9b43
"$php" -r '
    [$live, $key] = array_slice($argv, 1);
    $urls = [];
    foreach (glob("$live/sitemap-*.xml") as $file) {
        preg_match_all("#<loc>([^<]+)</loc>#", file_get_contents($file), $m);
        array_push($urls, ...$m[1]);
    }
    $body = json_encode(["host" => "bizpath.org", "key" => $key, "keyLocation" => "https://bizpath.org/$key.txt", "urlList" => array_values(array_unique($urls))]);
    $context = stream_context_create(["http" => ["method" => "POST", "header" => "Content-Type: application/json; charset=utf-8", "content" => $body, "timeout" => 20, "ignore_errors" => true]]);
    @file_get_contents("https://api.indexnow.org/indexnow", false, $context);
    $status = function_exists("http_get_last_response_headers") ? (http_get_last_response_headers()[0] ?? null) : null;
    printf("IndexNow: %d URLs, %s\n", count($urls), $status ?? "no response");
' "$live" "$indexnow_key" || true
