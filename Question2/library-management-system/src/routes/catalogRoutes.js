const express = require('express');
const router = express.Router();
const catalogController = require('../controllers/catalogController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/roles');
const validate = require('../middleware/validate');
const {
  addBookValidator,
  updateBookValidator,
  deleteBookValidator,
} = require('../validators/catalogValidators');

// All routes require librarian or admin role
router.use(auth);
router.use(authorize('librarian', 'admin'));

router.post('/', addBookValidator, validate, catalogController.addBook);
router.patch('/:id', updateBookValidator, validate, catalogController.updateBook);
router.delete('/:id', deleteBookValidator, validate, catalogController.deleteBook);

module.exports = router;
