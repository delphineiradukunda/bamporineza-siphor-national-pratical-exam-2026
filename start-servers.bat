@echo off
echo Starting Store Management System...
echo.

echo Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Failed to install backend dependencies
    pause
    exit /b 1
)

echo.
echo Testing Database Connection...
call npm run test-db
if %errorlevel% neq 0 (
    echo Database connection failed. Please check MySQL is running and credentials are correct.
    pause
    exit /b 1
)

echo.
echo Starting Backend Server...
start "SMS Backend" cmd /k "npm run dev"

echo.
echo Installing Frontend Dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo Failed to install frontend dependencies
    pause
    exit /b 1
)

echo.
echo Starting Frontend Server...
start "SMS Frontend" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause