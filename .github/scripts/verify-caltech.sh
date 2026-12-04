#!/usr/bin/env bash
set -euo pipefail
umask 077
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
git fetch --depth=1 --no-tags origin refs/heads/prod
git show FETCH_HEAD:release-revision.txt > "$work/expected-revision"
git show FETCH_HEAD:index.html > "$work/expected-homepage"
revision=$(cat "$work/expected-revision")
[[ "$revision" =~ ^[0-9a-f]{40}$ ]]

fetch_live() {
  curl --fail --silent --show-error --max-time 15 --header 'Cache-Control: no-cache' \
    "https://hack.caltech.edu/$1?release=$revision&attempt=$attempt" --output "$2"
}

# The Caltech host pulls once a minute. Allow time for a slow pull and retry.
for attempt in {1..30}; do
  if fetch_live release-revision.txt "$work/live-revision" &&
    cmp -s "$work/expected-revision" "$work/live-revision" &&
    fetch_live '' "$work/live-homepage" &&
    cmp -s "$work/expected-homepage" "$work/live-homepage"; then
    echo "Verified $revision at https://hack.caltech.edu/"
    exit 0
  fi
  if [[ "$attempt" != 30 ]]; then sleep 10; fi
done
echo "Caltech is not serving the published revision and homepage. Check the Caltech pull job." >&2
exit 1
