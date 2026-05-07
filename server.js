const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const babyRoutes = require('./routes/baby');
const feedRoutes = require('./routes/feed');
const diaperRoutes = require('./routes/diaper');

const app = express();
const PORT = process.env.PORT || 80;

// 中间件
app.use(cors());
app.use(express.json());

// 数据库连接
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/baby_life';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

// 路由
app.use('/api/baby', babyRoutes);
app.use('/api/feed', feedRoutes);
app.use('/api/diaper', diaperRoutes);

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '服务器内部错误' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
