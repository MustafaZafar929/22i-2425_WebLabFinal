const User = require('../models/User');
const generateToken = require('../utils/generateToken');

/**
 * Register a new member
 */
const register = async ({ name, email, password, phone, address }) => {
  // Check if user already exists
  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    const error = new Error('A user with this email already exists.');
    error.statusCode = 409;
    throw error;
  }

  // Create user (always member role on registration)
  const user = await User.create({
    name,
    email,
    password,
    phone: phone || '',
    address: address || '',
    role: 'member',
    status: 'active',
  });

  const token = generateToken(user._id);

  return {
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      phone: user.phone,
      address: user.address,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
  };
};

/**
 * Login a user
 */
const login = async ({ email, password }) => {
  // Find user with password
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

  if (!user) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  // Check password
  const isPasswordMatch = await user.comparePassword(password);
  if (!isPasswordMatch) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  // Check if account is suspended
  if (user.status === 'suspended') {
    const error = new Error('Your account has been suspended. Please contact an administrator.');
    error.statusCode = 403;
    throw error;
  }

  const token = generateToken(user._id);

  return {
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      phone: user.phone,
      address: user.address,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
  };
};

/**
 * Get user profile
 */
const getProfile = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    const error = new Error('User not found.');
    error.statusCode = 404;
    throw error;
  }

  return { user };
};

/**
 * Update user profile
 */
const updateProfile = async (userId, updateData) => {
  // Prevent role and status updates through profile
  const allowedUpdates = ['name', 'phone', 'address', 'email'];
  const updates = {};

  for (const key of Object.keys(updateData)) {
    if (allowedUpdates.includes(key) && updateData[key] !== undefined) {
      updates[key] = updateData[key];
    }
  }

  if (Object.keys(updates).length === 0) {
    const error = new Error('No valid fields to update.');
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findByIdAndUpdate(userId, updates, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    const error = new Error('User not found.');
    error.statusCode = 404;
    throw error;
  }

  return { user };
};

/**
 * Reset password
 */
const resetPassword = async (userId, currentPassword, newPassword) => {
  const user = await User.findById(userId).select('+password');

  if (!user) {
    const error = new Error('User not found.');
    error.statusCode = 404;
    throw error;
  }

  // Verify current password
  const isPasswordMatch = await user.comparePassword(currentPassword);
  if (!isPasswordMatch) {
    const error = new Error('Current password is incorrect.');
    error.statusCode = 400;
    throw error;
  }

  // Update password
  user.password = newPassword;
  await user.save();

  return { message: 'Password reset successful.' };
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  resetPassword,
};
