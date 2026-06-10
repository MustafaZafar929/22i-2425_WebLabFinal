const Book = require('../models/Book');
const Borrow = require('../models/Borrow');

/**
 * Add a new book to the catalog
 */
const addBook = async (bookData) => {
  // Check for duplicate ISBN
  const existingBook = await Book.findOne({ isbn: bookData.isbn });
  if (existingBook) {
    const error = new Error('A book with this ISBN already exists.');
    error.statusCode = 409;
    throw error;
  }

  // If availableCopies not provided, set it equal to totalCopies
  if (bookData.availableCopies === undefined || bookData.availableCopies === null) {
    bookData.availableCopies = bookData.totalCopies;
  }

  const book = await Book.create(bookData);
  return { book };
};

/**
 * Update a book in the catalog
 */
const updateBook = async (bookId, updateData) => {
  const book = await Book.findById(bookId);

  if (!book) {
    const error = new Error('Book not found.');
    error.statusCode = 404;
    throw error;
  }

  // Check ISBN uniqueness if being updated
  if (updateData.isbn && updateData.isbn !== book.isbn) {
    const existingBook = await Book.findOne({ isbn: updateData.isbn });
    if (existingBook) {
      const error = new Error('A book with this ISBN already exists.');
      error.statusCode = 409;
      throw error;
    }
  }

  // If totalCopies is being changed, adjust availableCopies accordingly
  if (updateData.totalCopies !== undefined) {
    const borrowedCount = book.totalCopies - book.availableCopies;
    if (updateData.totalCopies < borrowedCount) {
      const error = new Error(
        `Cannot reduce total copies below ${borrowedCount}. There are ${borrowedCount} copies currently borrowed.`
      );
      error.statusCode = 400;
      throw error;
    }
    // Maintain borrowed count, adjust available
    updateData.availableCopies = updateData.totalCopies - borrowedCount;
  }

  const updatedBook = await Book.findByIdAndUpdate(bookId, updateData, {
    new: true,
    runValidators: true,
  });

  return { book: updatedBook };
};

/**
 * Delete a book from the catalog
 */
const deleteBook = async (bookId) => {
  const book = await Book.findById(bookId);

  if (!book) {
    const error = new Error('Book not found.');
    error.statusCode = 404;
    throw error;
  }

  // Check if book has active borrows
  const activeBorrows = await Borrow.countDocuments({
    book: bookId,
    status: { $in: ['borrowed', 'overdue'] },
  });

  if (activeBorrows > 0) {
    const error = new Error(
      `Cannot delete this book. There are ${activeBorrows} active borrow(s).`
    );
    error.statusCode = 400;
    throw error;
  }

  await Book.findByIdAndDelete(bookId);

  return { message: 'Book deleted successfully.' };
};

module.exports = {
  addBook,
  updateBook,
  deleteBook,
};
