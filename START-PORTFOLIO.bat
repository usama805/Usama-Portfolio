@echo off
title Usama Rabi Portfolio
cd /d "%~dp0"
echo.
echo Installing project dependencies...
call npm.cmd install
if errorlevel 1 (
  echo.
  echo Dependency installation failed. Check your internet connection and Node.js installation.
  pause
  exit /b 1
)
echo.
echo Starting the portfolio...
call npm.cmd run dev
pause
