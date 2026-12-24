@echo off
rem Interactive Basic Immunology - opens the app in your default browser
cd /d "%~dp0"
if not exist "index.html" (
  echo Please extract the whole ZIP file first, then run this again.
  pause
  exit /b 1
)
start "" "index.html"
