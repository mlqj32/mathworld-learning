@echo off
setlocal EnableExtensions
title MathWorld Web Dev Server
cd /d "%~dp0"

echo.
echo ========================================
echo   MathWorld - Start Web Dev Server
echo ========================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js not found. Install from https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo [INFO] First run - installing dependencies...
  call npm install
  if errorlevel 1 (
    echo [ERROR] npm install failed
    pause
    exit /b 1
  )
)

echo [INFO] Starting dev server (default http://localhost:5173)
echo [INFO] If port 5173 is busy, Vite will use 5174, 5175, etc.
echo [INFO] Press Ctrl+C to stop
echo.

call npm run dev

echo.
pause
endlocal
