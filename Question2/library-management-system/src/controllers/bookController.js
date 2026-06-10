const bookService = require('../services/bookService');

/**
 * GET /api/books
 * Search and retrieve books
 */
const getBooks = async (req, res, next) => {
  try {
    const result = await bookService.getBooks(req.query);
    res.status(200).json({
      success: true,
      message: 'Books retrieved successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBooks,
};
