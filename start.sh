#!/bin/bash

echo "🚀 Starting LMS Project..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Start MySQL database
echo "📦 Starting MySQL database..."
docker run --name lms-mysql \
    -e MYSQL_ROOT_PASSWORD=password \
    -e MYSQL_DATABASE=lms_db \
    -e MYSQL_USER=lms_user \
    -e MYSQL_PASSWORD=lms_password \
    -p 3306:3306 \
    -d mysql:8.0

echo "⏳ Waiting for MySQL to be ready..."
sleep 30

# Create .env file for backend
echo "⚙️  Creating backend environment file..."
cat > backend/.env << EOF
DB_HOST=localhost
DB_PORT=3306
DB_NAME=lms_db
DB_USER=lms_user
DB_PASSWORD=lms_password
JWT_SECRET=your-super-secret-jwt-key-here-change-in-production
JWT_EXPIRY=3600
APP_ENV=development
APP_DEBUG=true
APP_URL=http://localhost:8000
UPLOAD_MAX_SIZE=10485760
UPLOAD_PATH=uploads/
EOF

# Install backend dependencies
echo "📥 Installing backend dependencies..."
cd backend
composer install

# Run database migrations
echo "🗄️  Setting up database..."
mysql -h localhost -P 3306 -u lms_user -plms_password lms_db < database/migrations/001_create_users_table.sql

# Start backend server
echo "🔧 Starting PHP backend server..."
php -S localhost:8000 -t public &
BACKEND_PID=$!

cd ..

# Install frontend dependencies
echo "📥 Installing frontend dependencies..."
cd frontend
npm install

# Start frontend development server
echo "⚛️  Starting React frontend server..."
npm start &
FRONTEND_PID=$!

cd ..

echo ""
echo "🎉 LMS Project is starting up!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8000"
echo "🗄️  Database: localhost:3306"
echo ""
echo "👤 Default admin account:"
echo "   Email: admin@lms.com"
echo "   Password: password"
echo ""
echo "📚 To stop the servers, press Ctrl+C"
echo ""

# Wait for user to stop
trap "echo '🛑 Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; docker stop lms-mysql; docker rm lms-mysql; exit" INT

wait
