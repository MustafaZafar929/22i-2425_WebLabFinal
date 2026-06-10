const memberService = require('../services/memberService');

/**
 * GET /api/members
 * Get all members (librarian/admin only)
 */
const getAllMembers = async (req, res, next) => {
  try {
    const result = await memberService.getAllMembers(req.query);
    res.status(200).json({
      success: true,
      message: 'Members retrieved successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/members/:id/status
 * Suspend or activate a member
 */
const updateMemberStatus = async (req, res, next) => {
  try {
    const result = await memberService.updateMemberStatus(req.params.id, req.body.status);
    res.status(200).json({
      success: true,
      message: `Member has been ${req.body.status} successfully.`,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllMembers,
  updateMemberStatus,
};
