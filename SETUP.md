# LMS 项目设置指南

## 🚀 快速开始

### 前置要求
- PHP 8.0+
- Composer
- Node.js 16+
- MySQL 8.0+
- Docker (可选)

### 方法 1: 使用启动脚本 (推荐)

1. 确保 Docker 正在运行
2. 给启动脚本执行权限：
   ```bash
   chmod +x start.sh
   ```
3. 运行启动脚本：
   ```bash
   ./start.sh
   ```

### 方法 2: 手动设置

#### 1. 设置数据库
```bash
# 使用 Docker 启动 MySQL
docker run --name lms-mysql \
    -e MYSQL_ROOT_PASSWORD=password \
    -e MYSQL_DATABASE=lms_db \
    -e MYSQL_USER=lms_user \
    -e MYSQL_PASSWORD=lms_password \
    -p 3306:3306 \
    -d mysql:8.0

# 或者使用本地 MySQL
mysql -u root -p
CREATE DATABASE lms_db;
CREATE USER 'lms_user'@'localhost' IDENTIFIED BY 'lms_password';
GRANT ALL PRIVILEGES ON lms_db.* TO 'lms_user'@'localhost';
FLUSH PRIVILEGES;
```

#### 2. 设置后端
```bash
cd backend

# 安装依赖
composer install

# 创建环境文件
cp env.example .env

# 编辑 .env 文件，设置数据库连接信息
# DB_HOST=localhost
# DB_PORT=3306
# DB_NAME=lms_db
# DB_USER=lms_user
# DB_PASSWORD=lms_password

# 运行数据库迁移
mysql -h localhost -P 3306 -u lms_user -plms_password lms_db < database/migrations/001_create_users_table.sql

# 启动后端服务器
php -S localhost:8000 -t public
```

#### 3. 设置前端
```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm start
```

## 🌐 访问地址

- **前端**: http://localhost:3000
- **后端 API**: http://localhost:8000
- **数据库**: localhost:3306

## 👤 默认账户

- **管理员账户**:
  - 邮箱: admin@lms.com
  - 密码: password

## 📁 项目结构

```
lms-project/
├── backend/                 # PHP 后端
│   ├── src/                # 源代码
│   │   ├── Config/         # 配置类
│   │   ├── Controllers/    # 控制器
│   │   ├── Models/         # 数据模型
│   │   ├── Services/       # 服务类
│   │   ├── Middleware/     # 中间件
│   │   └── Validators/     # 验证器
│   ├── database/           # 数据库迁移
│   └── public/             # 公共文件
├── frontend/               # React 前端
│   ├── src/                # 源代码
│   │   ├── components/     # 组件
│   │   ├── pages/          # 页面
│   │   ├── contexts/       # 上下文
│   │   ├── services/       # API 服务
│   │   └── types/          # TypeScript 类型
│   └── public/             # 公共文件
└── README.md               # 项目说明
```

## 🔧 技术栈

### 后端
- **PHP 8.0+** - 主要编程语言
- **Slim Framework** - 轻量级 Web 框架
- **Eloquent ORM** - 数据库 ORM
- **JWT** - 身份认证
- **MySQL** - 数据库

### 前端
- **React 18** - 用户界面框架
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架
- **React Query** - 数据获取
- **React Hook Form** - 表单处理

## 📚 主要功能

- ✅ 用户认证与授权
- ✅ 课程管理
- ✅ 学习进度跟踪
- ✅ 响应式设计
- ✅ 现代化 UI/UX
- ✅ 完整的 CRUD 操作
- ✅ 文件上传管理
- ✅ 实时通知系统

## 🚨 注意事项

1. **生产环境**: 请更改 JWT 密钥和数据库密码
2. **文件权限**: 确保 `uploads/` 目录可写
3. **CORS**: 生产环境请配置适当的 CORS 策略
4. **安全**: 启用 HTTPS 和适当的 CSP 策略

## 🐛 故障排除

### 常见问题

1. **数据库连接失败**
   - 检查 MySQL 服务是否运行
   - 验证数据库凭据
   - 确保端口 3306 未被占用

2. **Composer 安装失败**
   - 检查 PHP 版本 (需要 8.0+)
   - 验证 Composer 安装
   - 清除 Composer 缓存: `composer clear-cache`

3. **npm 安装失败**
   - 检查 Node.js 版本 (需要 16+)
   - 清除 npm 缓存: `npm cache clean --force`
   - 删除 node_modules 并重新安装

4. **端口冲突**
   - 检查端口 3000 和 8000 是否被占用
   - 使用 `lsof -i :3000` 查看端口占用情况

## 📞 支持

如果遇到问题，请检查：
1. 所有依赖是否正确安装
2. 环境变量是否正确设置
3. 数据库是否正常运行
4. 端口是否被占用

## 🎯 下一步

项目启动后，您可以：
1. 注册新用户账户
2. 创建课程和课程内容
3. 测试学习功能
4. 自定义 UI 和功能
5. 添加更多特性

祝您使用愉快！ 🎉
