// /config/session.js
const session = require('express-session');
const MongoStore = require('connect-mongo');
require('dotenv').config();

module.exports = session({
  secret: process.env.SESSION_SECRET || 'supersecretkey',
  resave: false,                  // không lưu lại nếu session không thay đổi
  saveUninitialized: false,       // không lưu session rỗng
  cookie: {
    maxAge: 1000 * 60 * 60,       // 1 giờ
    httpOnly: true                // bảo mật, chỉ cho server truy cập cookie
  },
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI || 'mongodb://localhost:27017/mvc_crud',
    collectionName: 'sessions'
  })
});
