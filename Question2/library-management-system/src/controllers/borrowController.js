const borrowService = require('../services/borrowService');

/**
 * POST /api/borrow
 * Borrow a book
 */
const borrowBook = async (req, res, next) => {
  try {
    const result = await borrowService.borrowBook(req.user._id, req.body.bookId);
    res.status(201).json({
      success: true,
      message: 'Book borrowed successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/borrow
 * Get borrow history for the authenticated user
 */
const getBorrowHistory = async (req, res, next) => {
  try {
    const result = await borrowService.getBorrowHistory(req.user._id, req.query);
    res.status(200).json({
      success: true,
      message: 'Borrow history retrieved successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/borrow/:id/return
 * Return a borrowed book
 */
const returnBook = async (req, res, next) => {
  try {
    const result = await borrowService.returnBook(req.params.id, req.user._id);
    res.status(200).json({
      success: true,
      message: 'Book returned successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/borrow/:id/renew
 * Renew a borrowed book
 */
const renewBook = async (req, res, next) => {
  try {
    const result = await borrowService.renewBook(req.params.id, req.user._id);
    res.status(200).json({
      success: true,
      message: 'Book renewed successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/borrow/overdue
 * Get all overdue borrowings (librarian/admin only)
 */
const getOverdueBorrowings = async (req, res, next) => {
  try {
    const result = await borrowService.getOverdueBorrowings(req.query);
    res.status(200).json({
      success: true,
      message: 'Overdue borrowings retrieved successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  borrowBook,
  getBorrowHistory,
  returnBook,
  renewBook,
  getOverdueBorrowings,
};
