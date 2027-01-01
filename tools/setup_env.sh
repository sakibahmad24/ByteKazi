#!/usr/bin/env bash
# One-time setup in a fresh cloud environment (also used as the environment setup script)
set -e
cd "$(dirname "$0")/.."
npm install --no-audit --no-fund
command -v ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
if ! ls /usr/bin/google-chrome /usr/bin/chromium /usr/bin/chromium-browser >/dev/null 2>&1; then
  npx playwright install --with-deps chromium
fi
python3 --version; ffmpeg -version | head -1; echo "setup ok"
