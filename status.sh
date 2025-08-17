#!/bin/bash

echo "🎨 手繪風格 LMS 專案狀態檢查"
echo "================================"
echo ""

# 檢查前端狀態
echo "📱 前端狀態檢查："
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "   ✅ React 前端: http://localhost:3000 (運行中)"
else
    echo "   ❌ React 前端: http://localhost:3000 (未運行)"
fi

# 檢查後端狀態
echo ""
echo "🔧 後端狀態檢查："
if curl -s http://localhost:8000 > /dev/null 2>&1; then
    echo "   ✅ PHP 後端: http://localhost:8000 (運行中)"
else
    echo "   ❌ PHP 後端: http://localhost:8000 (未運行)"
fi

# 檢查資料庫狀態
echo ""
echo "🗄️  資料庫狀態檢查："
if docker ps | grep -q "lms-mysql"; then
    echo "   ✅ MySQL 資料庫: localhost:3306 (Docker 容器運行中)"
else
    echo "   ❌ MySQL 資料庫: localhost:3306 (Docker 容器未運行)"
fi

echo ""
echo "🎯 快速啟動指令："
echo "   ./start-frontend.sh    # 啟動前端"
echo "   cd backend && php -S localhost:8000 -t public  # 啟動後端 (需要 PHP)"
echo ""

echo "🌐 訪問地址："
echo "   - 前端: http://localhost:3000"
echo "   - 後端: http://localhost:8000"
echo ""

echo "🎨 手繪風格特色："
echo "   - 溫暖的琥珀色系"
echo "   - 手寫風格字體"
echo "   - 不規則線條和有機形狀"
echo "   - 紙張質感和筆觸效果"
echo "   - 親切溫暖的視覺體驗"
