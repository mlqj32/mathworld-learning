@echo off
setlocal EnableExtensions
title MathWorld Native APK v1.2.1
cd /d "%~dp0"

echo.
echo ========================================
echo   数学世界 · 原生 APK（KaTeX 预渲染 + 静态 WebView）
echo   版本 1.2.1 - KaTeX 预渲染 + 全库零穿帮审计
echo ========================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] 需要 Node.js
  pause
  exit /b 1
)

echo [1/4] 同步 KaTeX 离线资源...
call node scripts\sync-katex-assets.js
if errorlevel 1 goto fail

echo.
echo [2/6] 同步 599 节内容到 assets...
call node scripts\sync-native-content.js
if errorlevel 1 goto fail

echo.
echo [3/6] 批量修复 LaTeX 定界符...
call node scripts\repair-latex-delimiters.js
call node scripts\repair-broken-math.js
if errorlevel 1 goto fail

echo.
echo [4/6] KaTeX 预渲染 + 全库审计...
call node scripts\sync-native-html.js
call node scripts\audit-native-prerender.js
if errorlevel 1 goto fail

echo.
echo [5/6] Gradle assembleDebug...
cd native-android
call gradlew.bat assembleDebug
if errorlevel 1 goto fail

set OUT=app\build\outputs\apk\debug\app-debug.apk
set DEST=..\MathWorld-Native-v1.2.1.apk
copy /Y "%OUT%" "%DEST%" >nul

echo.
echo ========================================
echo   构建成功
echo   请安装: %DEST%
echo   应用名: 数学世界·原生
echo   目录页应显示: 教材目录 + 原生 1.1.3 标签
echo   四宫格大卡片（非左侧窄条）
echo ========================================
cd ..
goto end

:fail
echo [ERROR] 构建失败
pause
exit /b 1

:end
pause
endlocal
