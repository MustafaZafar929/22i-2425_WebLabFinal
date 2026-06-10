const Book = require('../models/Book');

/**
 * Search and retrieve books with pagination
 */
const getBooks = async ({ search, category, author, page = 1, limit = 10 }) => {
  const query = {};

  // Text search across title, author, and description
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { author: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { isbn: { $regex: search, $options: 'i' } },
    ];
  }

  // Filter by category
  if (category) {
    query.category = { $regex: category, $options: 'i' };
  }

  // Filter by author
  if (author) {
    query.author = { $regex: author, $options: 'i' };
  }

  const skip = (page - 1) * limit;

  const [books, total] = await Promise.all([
    Book.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Book.countDocuments(query),
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    books,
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

module.exports = {
  getBooks,
};
