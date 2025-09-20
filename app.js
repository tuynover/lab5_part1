const dotenv = require('dotenv');
dotenv.config(); // Đọc biến môi trường đầu tiên

const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');
const morgan = require('morgan');
const cors = require('cors');
const supplierRoutes = require('./routes/supplierRouter');
const productRoutes = require('./routes/productRouter');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(morgan('dev'));
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Routes
app.use('/suppliers', supplierRoutes);
app.use('/products', productRoutes);

// Root
app.get('/', (req, res) => res.redirect('/suppliers'));

// Lấy cấu hình từ .env
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;   // ✅ Dùng trực tiếp biến MONGO_URI

console.log('MONGO_URI =', MONGO_URI);

// Kết nối MongoDB và khởi động server
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => console.log(`🚀 Server listening on port ${PORT}`));
  })
  .catch(err => console.error('❌ MongoDB connection error:', err.message));
