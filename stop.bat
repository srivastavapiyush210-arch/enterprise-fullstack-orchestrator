@echo off
echo ==========================================
echo Stopping Enterprise Full-Stack Orchestrator
echo ==========================================
echo.
echo Stopping Node.js (Frontend)...
taskkill /F /IM node.exe >nul 2>&1
echo Stopping Java (Backend)...
taskkill /F /IM java.exe >nul 2>&1
echo.
echo All servers have been safely stopped.
echo ==========================================
pause
