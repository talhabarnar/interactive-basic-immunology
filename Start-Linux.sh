#!/bin/sh
# Interactive Basic Immunology - opens the app in your default browser
cd "$(dirname "$0")" || exit 1
if command -v xdg-open >/dev/null 2>&1; then xdg-open index.html
else echo "Please open index.html in your web browser: $(pwd)/index.html"; fi
