const { param, body } = require('express-validator');
const mongoose = require('mongoose');

const updateMemberStatusValidator = [
  param('id')
    .notEmpty()
    .withMessage('Member ID is required')
    .custom((value) => {
      if (!mongoose.Types.ObjectId.isValid(value)) {
        throw new Error('Invalid member ID format');
      }
      return true;
    }),
  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(['active', 'suspended'])
    .withMessage('Status must be active or suspended'),
];

module.exports = {
  updateMemberStatusValidator,
};
