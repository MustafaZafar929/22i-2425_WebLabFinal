const catalogService = require('../services/catalogService');

/**
 * POST /api/catalog
 * Add a new book to the catalog
 */
const addBook = async (req, res, next) => {
  try {
    const result = await catalogService.addBook(req.body);
    res.status(201).json({
      success: true,
      message: 'Book added to catalog successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/catalog/:id
 * Update a book in the catalog
 */
const updateBook = async (req, res, next) => {
  try {
    const result = await catalogService.updateBook(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: 'Book updated successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/catalog/:id
 * Delete a book from the catalog
 */
const deleteBook = async (req, res, next) => {
  try {
    const result = await catalogService.deleteBook(req.params.id);
    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addBook,
  updateBook,
  deleteBook,
};
