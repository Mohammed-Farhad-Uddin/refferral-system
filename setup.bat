@echo off
echo 🚀 Setting up Referral & Credit System...

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not installed. Please install Docker first.
    pause
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker Compose is not installed. Please install Docker Compose first.
    pause
    exit /b 1
)

echo ✅ Docker and Docker Compose are installed

REM Create environment files if they don't exist
if not exist "backend\.env" (
    echo 📝 Creating backend environment file...
    copy "backend\env.example" "backend\.env"
    echo ⚠️  Please update backend\.env with your configuration
)

REM Create frontend environment file
if not exist "frontend\.env.local" (
    echo 📝 Creating frontend environment file...
    echo NEXT_PUBLIC_API_URL=http://localhost:5000/api > "frontend\.env.local"
)

REM Build and start services
echo 🔨 Building and starting services...
docker-compose up --build -d

REM Wait for services to be ready
echo ⏳ Waiting for services to start...
timeout /t 10 /nobreak >nul

REM Check if services are running
echo 🔍 Checking service status...
docker-compose ps

echo.
echo 🎉 Setup complete!
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend API: http://localhost:5000
echo 🗄️  MongoDB: mongodb://admin:password123@localhost:27017/referral-system
echo.
echo 📋 Useful commands:
echo   View logs: docker-compose logs -f
echo   Stop services: docker-compose down
echo   Restart services: docker-compose restart
echo   Rebuild: docker-compose up --build
echo.
echo 🔐 Default MongoDB credentials:
echo   Username: admin
echo   Password: password123
echo   Database: referral-system
echo.
echo ⚠️  Remember to change default passwords in production!
pause
