#!/usr/bin/env bash
# Run once from the user's Mac, where the existing Sakura SSH login works.
set -euo pipefail
project_dir="$(cd "$(dirname "$0")/.." && pwd)"
repo='omotenashi-preview/omotenashi-website'
key_file="$HOME/.ssh/omotenashi_deploy_ed25519"
remote='lifeisart@www1627.sakura.ne.jp'
for tool in gh ssh ssh-keygen; do command -v "$tool" > /dev/null; done
gh auth status
# Verify repository settings access before making changes.
gh secret list --repo "$repo" > /dev/null
ssh_args=(ssh -i "$HOME/.ssh/id_ed25519" -o BatchMode=yes -o IdentitiesOnly=yes
  -o StrictHostKeyChecking=yes -o "UserKnownHostsFile=$project_dir/.github/sakura_known_hosts"
  -o ConnectTimeout=20)
"${ssh_args[@]}" "$remote" '/bin/sh -s' <<'SH'
set -eu
target=/home/lifeisart/www/omote-nashi.info
test -d "$target" && test ! -L "$target"
test "$(cd "$target" && pwd -P)" = "$target"
command -v rsync > /dev/null
SH
if [[ ! -f "$key_file" ]]; then
  ssh-keygen -q -t ed25519 -N '' -C 'omotenashi-github-deploy' -f "$key_file"
fi
chmod 600 "$key_file"
public_key="$(ssh-keygen -y -P '' -f "$key_file")"
printf '%s omotenashi-github-deploy\n' "$public_key" > "$key_file.pub"

# Append one dedicated key, preserving every existing authorized key.
printf '%s\n' "$public_key" | "${ssh_args[@]}" "$remote" "/bin/sh -c 'set -eu; umask 077; mkdir -p \"\$HOME/.ssh\"; touch \"\$HOME/.ssh/authorized_keys\"; IFS= read -r pub; if ! grep -Fq \"\$pub\" \"\$HOME/.ssh/authorized_keys\"; then printf \"\\nno-agent-forwarding,no-port-forwarding,no-X11-forwarding,no-pty %s omotenashi-github-deploy\\n\" \"\$pub\" >> \"\$HOME/.ssh/authorized_keys\"; fi; chmod 700 \"\$HOME/.ssh\"; chmod 600 \"\$HOME/.ssh/authorized_keys\"'"
ssh -i "$key_file" -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes \
  -o "UserKnownHostsFile=$project_dir/.github/sakura_known_hosts" -o ConnectTimeout=20 \
  "$remote" 'test -d /home/lifeisart/www/omote-nashi.info'
# Pass the secret through stdin, never through command arguments or log output.
gh secret set SAKURA_OMOTENASHI_SSH_KEY --repo "$repo" < "$key_file"
gh variable set SAKURA_OMOTENASHI_DEPLOY_ENABLED --repo "$repo" --body true
gh workflow run sakura.yml --repo "$repo" --ref main
printf '\nSetup complete. Check deployment at:\nhttps://github.com/%s/actions/workflows/sakura.yml\n' "$repo"
