@echo off
echo ==========================================
echo Starting Enterprise Full-Stack Orchestrator
echo ==========================================
echo.

echo [1/2] Starting Spring Boot Backend (Port 8080)...
cd backend
start "Backend API (Spring Boot)" cmd /c ".\gradlew.bat bootRun"
cd ..

echo [2/2] Starting React Frontend (Port 5173)...
cd frontend
start "Frontend UI (Vite)" cmd /c "npm run dev"
cd ..

echo.
echo ==========================================
echo Both servers are starting up!
echo.
echo The Backend will be ready at: http://localhost:8080/swagger-ui.html
echo The Frontend will be ready at: http://localhost:5173/
echo.
echo Close this window to exit, or run stop.bat to kill servers.
echo ==========================================
pause
