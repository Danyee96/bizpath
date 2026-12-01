#!/usr/bin/env bash
set -euo pipefail
umask 077

release=${SSH_ORIGINAL_COMMAND:-}
if [[ ! $release =~ ^[0-9a-f]{40}-[0-9]+-[0-9]+$ ]]; then
    echo "Expected a GitHub release identifier." >&2
    exit 1
fi

root="$HOME/domains/bizpath.org/.codex-bizpath-production"
exec 9>"$root/deploy.lock"
flock -w 300 9
incoming=$(mktemp -d "$root/incoming.XXXXXXXX")
trap 'rm -rf "$incoming"' EXIT
tar -xzf - -C "$incoming"
bash "$incoming/release.sh" "$incoming" "$release"
