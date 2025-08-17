#!/bin/bash

echo "🎨 啟動手繪風格 LMS 前端..."
echo ""

# 檢查是否在正確的目錄
if [ ! -f "frontend/package.json" ]; then
    echo "❌ 錯誤：請在專案根目錄執行此腳本"
    echo "   當前目錄：$(pwd)"
    echo "   請確保您在 /Users/kaplamcheung/Downloads/cursor/free 目錄中"
    exit 1
fi

# 進入前端目錄
cd frontend

echo "📁 進入前端目錄：$(pwd)"
echo "📦 檢查依賴..."

# 檢查 node_modules 是否存在
if [ ! -d "node_modules" ]; then
    echo "📥 安裝依賴..."
    npm install
fi

echo "🚀 啟動 React 開發服務器..."
echo "🌐 訪問地址：http://localhost:3000"
echo ""

# 啟動開發服務器
npm start
