@echo off
rem Builds the site and opens it at http://localhost:4321 - close this window to stop.
cd /d "%~dp0"
set "PATH=%~dp0.node;%PATH%"
set ASTRO_TELEMETRY_DISABLED=1
call npm run build
if errorlevel 1 (
  echo The build failed. See the message above.
  pause
  exit /b 1
)
call npm run preview -- --open
pause
