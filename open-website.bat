@echo off
echo ================================
echo Opening VetCare Website
echo ================================
echo.
echo Make sure the server is running first!
echo If not, run start-server.bat
echo.
timeout /t 3
start http://localhost:3000/index.html
