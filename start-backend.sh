#!/bin/bash

echo "🐘 啟動 PHP 後端服務..."
echo "================================"
echo ""

# 檢查 Docker 是否運行
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker 未運行，請先啟動 Docker Desktop"
    exit 1
fi

# 檢查是否已有容器在運行
if docker ps | grep -q "lms-backend"; then
    echo "🔄 停止現有的後端容器..."
    docker-compose -f docker-compose.simple.yml down
fi

echo "🚀 啟動 PHP 後端容器..."
docker-compose -f docker-compose.simple.yml up -d

echo ""
echo "⏳ 等待服務啟動..."
sleep 10

# 檢查服務狀態
if curl -s http://localhost:8000 > /dev/null 2>&1; then
    echo "✅ PHP 後端服務已啟動: http://localhost:8000"
else
    echo "❌ 後端服務啟動失敗，檢查日誌..."
    docker-compose -f docker-compose.simple.yml logs lms-backend
fi

echo ""
echo "🌐 完整服務狀態："
echo "- 前端: http://localhost:3000 (React)"
echo "- 後端: http://localhost:8000 (PHP)"
echo "- 資料庫: localhost:3306 (MySQL Docker)"
echo ""
echo "📋 查看日誌: docker-compose -f docker-compose.simple.yml logs -f lms-backend"
echo "🛑 停止服務: docker-compose -f docker-compose.simple.yml down"
