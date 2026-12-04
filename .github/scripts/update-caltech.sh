#!/usr/bin/env bash
# The SSH server forces this key to run the website's fast-forward-only pull.
set -euo pipefail
umask 077
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
printf '%s\n' "${CALTECH_WEBSITE_PULL_KEY:?Missing website deployment key}" > "$work/key"
unset CALTECH_WEBSITE_PULL_KEY

git fetch --depth=1 --no-tags origin refs/heads/prod
git show FETCH_HEAD:release-revision.txt > "$work/expected-revision"
git show FETCH_HEAD:index.html > "$work/expected-homepage"
revision=$(cat "$work/expected-revision")
[[ "$revision" =~ ^[0-9a-f]{40}$ ]]

fetch_live() {
  curl --fail --silent --show-error --max-time 15 --header 'Cache-Control: no-cache' \
    "https://hack.caltech.edu/$1?release=$revision&attempt=$attempt" --output "$2"
}

# Retry transient network errors and a pull that overlapped with the cron lock.
for attempt in 1 2 3 4; do
  if timeout 150 ssh -F /dev/null -nT -o BatchMode=yes -o ConnectTimeout=10 \
      -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes \
      -o UserKnownHostsFile=.github/scripts/caltech-known-hosts -i "$work/key" \
      jzhou3@portal.caltech.edu &&
    fetch_live release-revision.txt "$work/live-revision" &&
    cmp -s "$work/expected-revision" "$work/live-revision" &&
    fetch_live '' "$work/live-homepage" &&
    cmp -s "$work/expected-homepage" "$work/live-homepage"; then
    echo "Verified $revision at https://hack.caltech.edu/"
    exit 0
  fi
  echo "Caltech pull or public verification failed (attempt $attempt)." >&2
  if [[ "$attempt" != 4 ]]; then sleep 10; fi
done
echo "The release could not be confirmed on the public Caltech site." >&2
exit 1
