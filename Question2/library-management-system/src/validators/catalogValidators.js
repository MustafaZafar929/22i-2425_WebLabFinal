const { body, param } = require('express-validator');
const mongoose = require('mongoose');

const addBookValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Book title is required')
    .isLength({ max: 300 })
    .withMessage('Title cannot exceed 300 characters'),
  body('author')
    .trim()
    .notEmpty()
    .withMessage('Author is required')
    .isLength({ max: 200 })
    .withMessage('Author name cannot exceed 200 characters'),
  body('isbn')
    .trim()
    .notEmpty()
    .withMessage('ISBN is required'),
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required'),
  body('description')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description cannot exceed 2000 characters'),
  body('totalCopies')
    .notEmpty()
    .withMessage('Total copies is required')
    .isInt({ min: 1 })
    .withMessage('Total copies must be at least 1')
    .toInt(),
];

const updateBookValidator = [
  param('id')
    .notEmpty()
    .withMessage('Book ID is required')
    .custom((value) => {
      if (!mongoose.Types.ObjectId.isValid(value)) {
        throw new Error('Invalid book ID format');
      }
      return true;
    }),
  body('title')
    .optional()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Title cannot exceed 300 characters'),
  body('author')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Author name cannot exceed 200 characters'),
  body('isbn')
    .optional()
    .trim(),
  body('category')
    .optional()
    .trim(),
  body('description')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description cannot exceed 2000 characters'),
  body('totalCopies')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Total copies must be at least 1')
    .toInt(),
  body('availableCopies')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Available copies cannot be negative')
    .toInt(),
];

const deleteBookValidator = [
  param('id')
    .notEmpty()
    .withMessage('Book ID is required')
    .custom((value) => {
      if (!mongoose.Types.ObjectId.isValid(value)) {
        throw new Error('Invalid book ID format');
      }
      return true;
    }),
];

module.exports = {
  addBookValidator,
  updateBookValidator,
  deleteBookValidator,
};
