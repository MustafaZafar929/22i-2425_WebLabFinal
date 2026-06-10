const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const { searchBooksValidator } = require('../validators/bookValidators');

// All book routes require authentication
router.get('/', auth, searchBooksValidator, validate, bookController.getBooks);

module.exports = router;
