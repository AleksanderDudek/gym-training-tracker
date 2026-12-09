#!/bin/sh
# Instaluje dwa LaunchAgenty synchronizacji Naffy (spec: docs/superpowers/specs/2026-12-09-subskrypcja-naffy-design.md):
#   local.gymtracker.naffy-sync           pełna lista sklepu: przy logowaniu i co 24 h
#   local.gymtracker.naffy-sync-requests  „właśnie zapłaciłem”: co 5 minut
# Uruchom z katalogu repozytorium: sh scripts/naffy-sync/install.sh
# Odinstalowanie: sh scripts/naffy-sync/install.sh --remove
set -eu

REPO=$(cd "$(dirname "$0")/../.." && pwd)
AGENTS="$HOME/Library/LaunchAgents"
LOGS="$HOME/Library/Logs/gymtracker-naffy-sync"
NPX=$(command -v npx)
DOMAIN="gui/$(id -u)"

remove() {
  for name in local.gymtracker.naffy-sync local.gymtracker.naffy-sync-requests; do
    launchctl bootout "$DOMAIN/$name" 2>/dev/null || true
    rm -f "$AGENTS/$name.plist"
  done
}

if [ "${1:-}" = "--remove" ]; then
  remove
  echo "Usunięte."
  exit 0
fi

mkdir -p "$AGENTS" "$LOGS"
remove

write() {
  name=$1; flag=$2; schedule=$3
  cat > "$AGENTS/$name.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$name</string>
  <key>WorkingDirectory</key><string>$REPO</string>
  <key>ProgramArguments</key>
  <array>
    <string>$NPX</string><string>tsx</string><string>scripts/naffy-sync/sync.ts</string>$flag
  </array>
  <key>EnvironmentVariables</key>
  <dict><key>PATH</key><string>$(dirname "$NPX"):/usr/bin:/bin</string></dict>
  $schedule
  <key>StandardOutPath</key><string>$LOGS/$name.log</string>
  <key>StandardErrorPath</key><string>$LOGS/$name.log</string>
</dict>
</plist>
PLIST
  launchctl bootstrap "$DOMAIN" "$AGENTS/$name.plist"
}

write local.gymtracker.naffy-sync "" "<key>RunAtLoad</key><true/><key>StartInterval</key><integer>86400</integer>"
write local.gymtracker.naffy-sync-requests "<string>--requests</string>" "<key>StartInterval</key><integer>300</integer>"

echo "Zainstalowane. Logi: $LOGS"
