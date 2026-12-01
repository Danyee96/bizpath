#!/usr/bin/env bash
set -euo pipefail

archive=${1:?usage: deploy/package.sh /absolute/path/to/archive.tar.gz}
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT

if [[ -f frontend/package.json ]]; then
    (
        cd frontend
        npm ci
        VITE_API_BASE_URL=/api VITE_SITE_URL=https://bizpath.org npm run build
        VITE_SITE_URL=https://bizpath.org npm run validate:seo
    )
    cp -R frontend/dist "$stage/web"
else
    if [[ -d frontend/src ]]; then
        echo "Frontend source requires a package.json and npm lockfile." >&2
        exit 1
    fi
    git archive HEAD frontend/dist | tar -x -C "$stage"
    mv "$stage/frontend/dist" "$stage/web"
    rmdir "$stage/frontend"
fi

test -s "$stage/web/index.html"
cp deploy/hostinger-web.htaccess "$stage/web/.htaccess"
if [[ -f "$stage/web/en/index.html" && -f "$stage/web/ar/index.html" ]]; then
    mkdir "$stage/web/.localized"
    mv "$stage/web/en" "$stage/web/ar" "$stage/web/.localized/"
fi
python3 - "$stage/web" <<'PY'
from pathlib import Path
import sys

for path in Path(sys.argv[1]).rglob("*"):
    if path.is_file() and path.suffix in {".html", ".js"}:
        content = path.read_bytes()
        relative = content.replace(b"https://api.bizpath.org/api", b"/api")
        if content != relative:
            path.write_bytes(relative)
PY

git archive HEAD backend | tar -x -C "$stage"
cp deploy/hostinger-release.sh "$stage/release.sh"
tar -czf "$archive" -C "$stage" backend web release.sh
