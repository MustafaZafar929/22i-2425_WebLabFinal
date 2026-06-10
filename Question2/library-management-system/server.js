const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const connectDB = require('./src/config/db');
const { port } = require('./src/config');
const { errorHandler, notFoundHandler } = require('./src/middleware/errorHandler');

// Route imports
const authRoutes = require('./src/routes/authRoutes');
const bookRoutes = require('./src/routes/bookRoutes');
const borrowRoutes = require('./src/routes/borrowRoutes');
const catalogRoutes = require('./src/routes/catalogRoutes');
const memberRoutes = require('./src/routes/memberRoutes');

const app = express();

// Security middleware
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: 'Too many requests, please try again later.',
  },
});
app.use('/api/', limiter);

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/borrow', borrowRoutes);
app.use('/api/catalog', catalogRoutes);
app.use('/api/members', memberRoutes);
// Singular path for member status update (as per spec)
const memberController = require('./src/controllers/memberController');
const auth = require('./src/middleware/auth');
const authorize = require('./src/middleware/roles');
const validate = require('./src/middleware/validate');
const { updateMemberStatusValidator } = require('./src/validators/memberValidators');
app.patch(
  '/api/member/:id/status',
  auth,
  authorize('librarian', 'admin'),
  updateMemberStatusValidator,
  validate,
  memberController.updateMemberStatus
);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Library Management System API is running' });
});

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Only connect to DB and start server when run directly (not when imported for testing)
if (require.main === module) {
  connectDB().then(() => {
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  });
}

module.exports = app;
