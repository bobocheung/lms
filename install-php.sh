#!/bin/bash

echo "🐘 安裝 PHP 開發環境..."
echo "================================"
echo ""

# 檢查是否已安裝 PHP
if command -v php &> /dev/null; then
    echo "✅ PHP 已經安裝: $(php -v | head -1)"
    exit 0
fi

echo "📋 安裝選項："
echo "1. 下載 MAMP (推薦 - 包含 Apache, MySQL, PHP)"
echo "2. 使用官方 PHP 安裝包"
echo "3. 手動安裝說明"
echo ""

read -p "請選擇安裝方式 (1-3): " choice

case $choice in
    1)
        echo "📥 下載 MAMP..."
        echo "正在打開 MAMP 下載頁面..."
        open "https://www.mamp.info/en/downloads/"
        echo ""
        echo "📋 安裝步驟："
        echo "1. 下載並安裝 MAMP"
        echo "2. 啟動 MAMP"
        echo "3. 將專案文件複製到 MAMP 的 htdocs 目錄"
        echo "4. 訪問 http://localhost:8888/your-project"
        ;;
    2)
        echo "📥 下載官方 PHP 安裝包..."
        echo "正在打開 PHP 下載頁面..."
        open "https://www.php.net/downloads.php"
        echo ""
        echo "📋 安裝步驟："
        echo "1. 下載 macOS 版本的 PHP"
        echo "2. 解壓並配置環境變數"
        echo "3. 安裝 Composer 依賴"
        ;;
    3)
        echo "📋 手動安裝說明："
        echo ""
        echo "方法 A: 使用 Homebrew"
        echo "1. 安裝 Homebrew: /bin/bash -c \"\$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""
        echo "2. 安裝 PHP: brew install php"
        echo ""
        echo "方法 B: 使用 MAMP"
        echo "1. 下載 MAMP: https://www.mamp.info/en/downloads/"
        echo "2. 安裝並啟動 MAMP"
        echo "3. 將專案放在 htdocs 目錄"
        echo ""
        echo "方法 C: 使用 Docker"
        echo "1. 安裝 Docker Desktop"
        echo "2. 使用 docker-compose 運行 PHP 環境"
        ;;
    *)
        echo "❌ 無效選擇"
        exit 1
        ;;
esac

echo ""
echo "🎯 快速啟動後端 (安裝 PHP 後)："
echo "cd backend"
echo "php -S localhost:8000 -t public"
echo ""
echo "🌐 訪問地址："
echo "- 前端: http://localhost:3000"
echo "- 後端: http://localhost:8000"
