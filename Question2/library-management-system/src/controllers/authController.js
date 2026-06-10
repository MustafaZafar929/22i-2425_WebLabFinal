const authService = require('../services/authService');

/**
 * POST /api/auth/register
 * Register a new member
 */
const register = async (req, res, next) => {
  try {
    const result = await authService.register(req.body);
    res.status(201).json({
      success: true,
      message: 'Registration successful.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/login
 * Login user
 */
const login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body);
    res.status(200).json({
      success: true,
      message: 'Login successful.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/auth/profile
 * Get authenticated user's profile
 */
const getProfile = async (req, res, next) => {
  try {
    const result = await authService.getProfile(req.user._id);
    res.status(200).json({
      success: true,
      message: 'Profile retrieved successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/auth/profile
 * Update authenticated user's profile
 */
const updateProfile = async (req, res, next) => {
  try {
    const result = await authService.updateProfile(req.user._id, req.body);
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/auth/reset-password
 * Reset authenticated user's password
 */
const resetPassword = async (req, res, next) => {
  try {
    const result = await authService.resetPassword(
      req.user._id,
      req.body.currentPassword,
      req.body.newPassword
    );
    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  resetPassword,
};
