@echo off
setlocal
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\desktop.ps1" -Action install
set "RESULT=%ERRORLEVEL%"
if not "%RESULT%"=="0" echo ERROR: Operation failed. See details above.
pause
exit /b %RESULT%
