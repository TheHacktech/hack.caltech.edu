#!/bin/bash
set -euo pipefail
umask 077
state="$HOME/.local/state/hacktech-deploy"
cd "$state"

# Serialize startup and recovery. Queue h is reserved for this user's website pull.
exec 8>schedule.lock
flock 8
pending=$(atq -q h)
if [[ -z "$pending" ]]; then
  printf '%s\n' 'exec "$HOME/.local/state/hacktech-deploy/schedule-pull" >> "$HOME/hacktech-pull.log" 2>&1' |
    env -i HOME="$HOME" USER="$(id -un)" LOGNAME="$(id -un)" PATH=/usr/bin:/bin SHELL=/bin/bash \
      at -M -q h now + 1 minute 2>schedule-at.log || { cat schedule-at.log >&2; exit 1; }
fi
exec 8>&-

# Queue the next invocation first so a transient fetch failure cannot stop polling.
exec "$state/check-prod"
