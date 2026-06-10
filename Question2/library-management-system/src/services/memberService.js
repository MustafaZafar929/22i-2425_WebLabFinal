const User = require('../models/User');

/**
 * Get all members (librarian/admin)
 */
const getAllMembers = async ({ page = 1, limit = 10, status, role }) => {
  const query = {};

  if (status) {
    query.status = status;
  }

  if (role) {
    query.role = role;
  }

  const skip = (page - 1) * limit;

  const [members, total] = await Promise.all([
    User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    User.countDocuments(query),
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    members,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
};

/**
 * Update member status (suspend/activate)
 */
const updateMemberStatus = async (memberId, newStatus) => {
  const member = await User.findById(memberId);

  if (!member) {
    const error = new Error('Member not found.');
    error.statusCode = 404;
    throw error;
  }

  // Prevent changing status of admin users
  if (member.role === 'admin') {
    const error = new Error('Cannot change the status of an admin account.');
    error.statusCode = 403;
    throw error;
  }

  member.status = newStatus;
  await member.save();

  return {
    member: {
      _id: member._id,
      name: member.name,
      email: member.email,
      role: member.role,
      status: member.status,
      phone: member.phone,
      address: member.address,
      createdAt: member.createdAt,
      updatedAt: member.updatedAt,
    },
  };
};

module.exports = {
  getAllMembers,
  updateMemberStatus,
};
