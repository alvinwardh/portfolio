#!/bin/sh
# Prints /cv to public/Alvin-Wardhana-Utama-CV.pdf. Run `npm run build` first.
set -e
PORT=3111
npx next start -p $PORT >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER' EXIT
until curl -sf "http://localhost:$PORT/cv" >/dev/null; do sleep 0.5; done
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --user-data-dir="$(mktemp -d)" --no-pdf-header-footer \
  --print-to-pdf="public/Alvin-Wardhana-Utama-CV.pdf" "http://localhost:$PORT/cv"
