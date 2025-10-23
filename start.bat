@echo off
echo 🍅 Starting Tomato Disease Detection System
echo ==========================================

echo.
echo 📦 Installing dependencies...
cd backend
call npm install
cd ../frontend
call npm install
cd ..

echo.
echo 🗄️ Setting up database...
python setup.py

echo.
echo 🚀 Starting backend server...
start "Backend Server" cmd /k "cd backend && npm start"

echo.
echo ⏳ Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak > nul

echo.
echo 🌐 Starting frontend...
start "Frontend Server" cmd /k "cd frontend && npm start"

echo.
echo ✅ System started successfully!
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend: http://localhost:5001
echo.
echo Press any key to exit...
pause > nul
