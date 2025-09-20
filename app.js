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

// >>> Swagger cấu hình
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Product–Supplier API',
      version: '1.0.0',
      description: 'RESTful APIs cho quản lý Product & Supplier',
    },
    servers: [{ url: 'http://localhost:5000' }], // đổi port nếu khác
  },
  // Đường dẫn tới các file có comment @swagger
  apis: ['./routes/*.js'],
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// <<< Hết Swagger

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
const MONGO_URI = process.env.MONGO_URI;

console.log('MONGO_URI =', MONGO_URI);

// Kết nối MongoDB và khởi động server
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => console.log(`🚀 Server listening on port ${PORT}`));
  })
  .catch(err => console.error('❌ MongoDB connection error:', err.message));
