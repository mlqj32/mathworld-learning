@echo off
setlocal EnableExtensions
title MathWorld - Build Android APK
cd /d "%~dp0"

echo.
echo ========================================
echo   MathWorld - Build Android APK
echo ========================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js not found
  pause
  exit /b 1
)

where java >nul 2>&1
if errorlevel 1 (
  echo [WARN] Java not found. JDK 17+ and Android SDK required for APK build.
)

echo [1/4] npm install...
call npm install
if errorlevel 1 goto fail

echo.
echo [2/4] npm run build...
call npm run build
if errorlevel 1 goto fail

echo.
echo [3/4] cap sync android...
cd web
if not exist "android\" (
  echo [INFO] First run - cap add android...
  call npx cap add android
)
call npx cap sync android
if errorlevel 1 goto fail

REM Android Gradle 不支持含中文的项目路径，需开启实验性绕过
findstr /C:"android.overridePathCheck=true" android\gradle.properties >nul 2>&1
if errorlevel 1 (
  echo android.overridePathCheck=true>> android\gradle.properties
  echo [INFO] Added android.overridePathCheck=true for non-ASCII path
)

echo.
echo [4/4] gradlew assembleDebug...
cd android
call gradlew.bat assembleDebug
if errorlevel 1 goto open_studio

echo.
echo ========================================
echo   BUILD OK
echo   APK: web\android\app\build\outputs\apk\debug\app-debug.apk
echo ========================================
cd ..\..
goto end

:open_studio
echo.
echo [WARN] Gradle failed. Open web\android in Android Studio to build manually.
cd ..\..
call npx cap open android
goto end

:fail
echo.
echo [ERROR] Build failed. See log above.
pause
exit /b 1

:end
pause
endlocal
