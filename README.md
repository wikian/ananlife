# 宝宝成长记录后端服务

基于 Node.js + Express + MongoDB 的后端 API 服务。

## API 接口

### 宝宝信息
- `GET /api/baby/:userId` - 获取宝宝信息
- `POST /api/baby` - 创建/更新宝宝信息

### 喂养记录
- `GET /api/feed/:userId/:babyId` - 获取喂养记录列表
- `POST /api/feed` - 添加喂养记录
- `PUT /api/feed/:id` - 更新喂养记录
- `DELETE /api/feed/:id` - 删除喂养记录

### 尿布记录
- `GET /api/diaper/:userId/:babyId` - 获取尿布记录列表
- `POST /api/diaper` - 添加尿布记录
- `PUT /api/diaper/:id` - 更新尿布记录
- `DELETE /api/diaper/:id` - 删除尿布记录

## 腾讯云部署

### 1. 创建 MongoDB 数据库
在腾讯云控制台创建 MongoDB 实例，获取连接字符串。

### 2. 设置环境变量
部署时设置 `MONGODB_URI` 环境变量：
```
mongodb://用户名:密码@数据库地址:27017/baby_life
```

### 3. 上传代码包
将整个项目目录打包上传到腾讯云云托管。

### 4. 配置环境
在云托管控制台配置：
- 环境变量：`MONGODB_URI`
- 端口：80

## 本地运行

```bash
npm install
npm start
```

## 环境变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| PORT | 服务端口 | 80 |
| MONGODB_URI | MongoDB 连接地址 | mongodb://localhost:27017/baby_life |
