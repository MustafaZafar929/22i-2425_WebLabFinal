const { body, param } = require('express-validator');
const mongoose = require('mongoose');

const borrowBookValidator = [
  body('bookId')
    .notEmpty()
    .withMessage('Book ID is required')
    .custom((value) => {
      if (!mongoose.Types.ObjectId.isValid(value)) {
        throw new Error('Invalid book ID format');
      }
      return true;
    }),
];

const returnBookValidator = [
  param('id')
    .notEmpty()
    .withMessage('Borrow ID is required')
    .custom((value) => {
      if (!mongoose.Types.ObjectId.isValid(value)) {
        throw new Error('Invalid borrow ID format');
      }
      return true;
    }),
];

const renewBookValidator = [
  param('id')
    .notEmpty()
    .withMessage('Borrow ID is required')
    .custom((value) => {
      if (!mongoose.Types.ObjectId.isValid(value)) {
        throw new Error('Invalid borrow ID format');
      }
      return true;
    }),
];

module.exports = {
  borrowBookValidator,
  returnBookValidator,
  renewBookValidator,
};
