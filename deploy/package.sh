#!/usr/bin/env bash
set -euo pipefail

archive=${1:?usage: deploy/package.sh /absolute/path/to/archive.tar.gz}
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT

if [[ -f frontend/package.json ]]; then
    python3 -m venv "$stage/python"
    "$stage/python/bin/python3" -m pip install --disable-pip-version-check 'Pillow==12.3.0'
    (
        cd frontend
        npm ci
        PATH="$stage/python/bin:$PATH" VITE_API_BASE_URL=/api VITE_SITE_URL=https://bizpath.org npm run build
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
