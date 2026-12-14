@echo off
setlocal
cd /d "%~dp0"
title Fluxform - Local server
set "URL=http://127.0.0.1:3012/"
node.exe -e "fetch(process.env.URL,{signal:AbortSignal.timeout(2500)}).then(r=>r.text()).then(s=>process.exit(s.includes('Fluxform')?0:1)).catch(()=>process.exit(1))"
if not errorlevel 1 goto open
if not exist ".next\BUILD_ID" (
  call pnpm.cmd build
  if errorlevel 1 goto failed
)
echo Keep the Fluxform server window open while using the site.
start "Fluxform - Local server - close to stop" /min node.exe node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3012
for /l %%i in (1,1,20) do (
  node.exe -e "fetch(process.env.URL,{signal:AbortSignal.timeout(2500)}).then(r=>r.text()).then(s=>process.exit(s.includes('Fluxform')?0:1)).catch(()=>process.exit(1))"
  if not errorlevel 1 goto open
  timeout /t 1 /nobreak >nul
)
:failed
echo Could not start Fluxform. Check the server window and port 3012.
pause
exit /b 1
:open
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --new-window "%URL%"
) else (
  start "" "%URL%"
)
