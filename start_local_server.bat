@echo off
setlocal
cd /d "%~dp0"
title KIRAMEKI Local Server
where python >nul 2>&1
if errorlevel 1 (
  echo Python was not found. Please install Python and add it to PATH.
  pause
  exit /b 1
)
echo ============================================
echo KIRAMEKI - LOCAL TEST SERVER
echo PC:    http://localhost:8000/
echo Phone: http://192.168.10.108:8000/
echo If the phone URL stops working, run ipconfig to check your IPv4 address.
echo Press Ctrl+C to stop. Use only on a trusted private network.
echo ============================================
python -m http.server 8000 --bind 0.0.0.0
 echo.
echo Server stopped or could not start.
pause
