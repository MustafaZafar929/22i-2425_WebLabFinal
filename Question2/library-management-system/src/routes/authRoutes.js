const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  registerValidator,
  loginValidator,
  updateProfileValidator,
  resetPasswordValidator,
} = require('../validators/authValidators');

// Public routes
router.post('/register', registerValidator, validate, authController.register);
router.post('/login', loginValidator, validate, authController.login);

// Protected routes
router.get('/profile', auth, authController.getProfile);
router.patch('/profile', auth, updateProfileValidator, validate, authController.updateProfile);
router.patch('/reset-password', auth, resetPasswordValidator, validate, authController.resetPassword);

module.exports = router;
