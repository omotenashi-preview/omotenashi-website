#!/usr/bin/env bash
set -euo pipefail

project_dir="$(cd "$(dirname "$0")/.." && pwd)"
release_dir="${1:?Pass the release directory containing public/ and manifest.json}"
: "${SAKURA_OMOTENASHI_SSH_KEY:?The dedicated deployment secret is not configured}"
: "${GITHUB_SHA:?Run this deployment from GitHub Actions}"
: "${GITHUB_RUN_ID:?Missing run ID}"
: "${GITHUB_RUN_ATTEMPT:?Missing run attempt}"
[[ "$GITHUB_SHA" =~ ^[0-9a-f]{40}$ ]]
[[ "$GITHUB_RUN_ID" =~ ^[0-9]+$ && "$GITHUB_RUN_ATTEMPT" =~ ^[0-9]+$ ]]
run_key="$GITHUB_SHA-$GITHUB_RUN_ID-$GITHUB_RUN_ATTEMPT"
target='/home/lifeisart/www/omote-nashi.info'
remote='lifeisart@www1627.sakura.ne.jp'
backup="/home/lifeisart/omotenashi-deploy-backups/$run_key"

# Validate the complete payload before opening any connection.
python3 - "$release_dir" "$GITHUB_SHA" <<'PY'
from pathlib import Path
import hashlib, json, sys
root = Path(sys.argv[1])
manifest = json.loads((root / 'manifest.json').read_text())
assert manifest['git_revision'] == sys.argv[2], 'Commit mismatch'
assert manifest['site_config']['base_url'] == 'https://omote-nashi.info/'
public = root / 'public'
files = {str(p.relative_to(public)): p for p in public.rglob('*') if p.is_file()}
assert set(files) == set(manifest['files']), 'Unexpected or missing payload files'
assert {'index.html', 'en/index.html'} <= set(files)
for name, path in files.items():
    assert not path.is_symlink()
    assert not any(part.startswith('.') for part in Path(name).parts)
    assert hashlib.sha256(path.read_bytes()).hexdigest() == manifest['files'][name], name
PY

key_dir="$(mktemp -d)"
trap 'rm -rf "$key_dir"' EXIT
chmod 700 "$key_dir"
printf '%s\n' "$SAKURA_OMOTENASHI_SSH_KEY" > "$key_dir/key"
unset SAKURA_OMOTENASHI_SSH_KEY
chmod 600 "$key_dir/key"
ssh-keygen -y -P '' -f "$key_dir/key" > /dev/null
ssh_args=(ssh -i "$key_dir/key" -o BatchMode=yes -o IdentitiesOnly=yes
  -o StrictHostKeyChecking=yes -o "UserKnownHostsFile=$project_dir/.github/sakura_known_hosts"
  -o ConnectTimeout=20 -o ServerAliveInterval=15 -o ServerAliveCountMax=3)

# Use sh explicitly because Sakura accounts may default to csh.
"${ssh_args[@]}" "$remote" "/bin/sh -s -- $target $backup" <<'SH'
set -eu
target=$1
backup=$2
test -d "$target" && test ! -L "$target"
test "$(cd "$target" && pwd -P)" = "$target"
links=$(find "$target" -type l -print)
test -z "$links" || { echo 'Refusing to deploy through existing symlinks' >&2; exit 1; }
command -v rsync > /dev/null
test ! -L /home/lifeisart/omotenashi-deploy-backups
umask 077
mkdir -p /home/lifeisart/omotenashi-deploy-backups
test "$(cd /home/lifeisart/omotenashi-deploy-backups && pwd -P)" = /home/lifeisart/omotenashi-deploy-backups
mkdir "$backup"
cp -Rp "$target" "$backup/site-before"
SH

printf -v transport '%q ' "${ssh_args[@]}"
# Preserve unrelated files; no --delete. A full backup exists outside www.
rsync -rltz --delay-updates --chmod=D755,F644 -e "$transport" \
  "$release_dir/public/" "$remote:$target/"
rsync -rt -e "$transport" "$release_dir/manifest.json" "$remote:$backup/manifest.json"
python3 "$project_dir/scripts/verify_deployment.py" "$release_dir"
"${ssh_args[@]}" "$remote" "/bin/sh -s -- $backup" <<'SH'
set -eu
cp "$1/manifest.json" /home/lifeisart/omotenashi-deploy-backups/last-successful.json
SH
printf 'Published commit %s. Backup: %s/site-before\n' "$GITHUB_SHA" "$backup"
