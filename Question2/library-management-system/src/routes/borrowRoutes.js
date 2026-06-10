const express = require('express');
const router = express.Router();
const borrowController = require('../controllers/borrowController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/roles');
const validate = require('../middleware/validate');
const {
  borrowBookValidator,
  returnBookValidator,
  renewBookValidator,
} = require('../validators/borrowValidators');

// All routes require authentication
router.use(auth);

// Borrow book (member only)
router.post('/', authorize('member'), borrowBookValidator, validate, borrowController.borrowBook);

// Get borrow history
router.get('/', borrowController.getBorrowHistory);

// Get overdue borrowings (librarian/admin only) — specific route before :id routes
router.get('/overdue', authorize('librarian', 'admin'), borrowController.getOverdueBorrowings);

// Return a book
router.patch('/:id/return', returnBookValidator, validate, borrowController.returnBook);

// Renew a book
router.patch('/:id/renew', renewBookValidator, validate, borrowController.renewBook);

module.exports = router;
