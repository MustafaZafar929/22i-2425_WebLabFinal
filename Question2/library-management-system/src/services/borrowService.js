const Borrow = require('../models/Borrow');
const Book = require('../models/Book');
const User = require('../models/User');
const { BORROW_STATUS, BORROW_LIMITS } = require('../utils/constants');

/**
 * Borrow a book
 */
const borrowBook = async (memberId, bookId) => {
  // Check if member is active
  const member = await User.findById(memberId);
  if (!member) {
    const error = new Error('Member not found.');
    error.statusCode = 404;
    throw error;
  }

  if (member.status === 'suspended') {
    const error = new Error('Your account is suspended. You cannot borrow books.');
    error.statusCode = 403;
    throw error;
  }

  // Check active borrows count
  const activeBorrows = await Borrow.countDocuments({
    member: memberId,
    status: { $in: ['borrowed', 'overdue'] },
  });

  if (activeBorrows >= BORROW_LIMITS.MAX_BORROWED_BOOKS) {
    const error = new Error(
      `You have reached the maximum limit of ${BORROW_LIMITS.MAX_BORROWED_BOOKS} borrowed books.`
    );
    error.statusCode = 400;
    throw error;
  }

  // Check if book exists and is available
  const book = await Book.findById(bookId);
  if (!book) {
    const error = new Error('Book not found.');
    error.statusCode = 404;
    throw error;
  }

  if (book.availableCopies <= 0) {
    const error = new Error('This book is currently not available.');
    error.statusCode = 400;
    throw error;
  }

  // Check if member already has this book borrowed
  const existingBorrow = await Borrow.findOne({
    member: memberId,
    book: bookId,
    status: { $in: ['borrowed', 'overdue'] },
  });

  if (existingBorrow) {
    const error = new Error('You have already borrowed this book.');
    error.statusCode = 400;
    throw error;
  }

  // Calculate due date (14 days from now)
  const borrowDate = new Date();
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + BORROW_LIMITS.DEFAULT_BORROW_DAYS);

  // Create borrow record
  const borrow = await Borrow.create({
    member: memberId,
    book: bookId,
    borrowDate,
    dueDate,
    status: 'borrowed',
  });

  // Update available copies
  book.availableCopies -= 1;
  await book.save();

  // Populate references for response
  await borrow.populate('member', 'name email');
  await borrow.populate('book', 'title author isbn');

  return { borrow };
};

/**
 * Get user's borrow history
 */
const getBorrowHistory = async (memberId, { status, page = 1, limit = 10 }) => {
  const query = { member: memberId };

  if (status) {
    query.status = status;
  }

  const skip = (page - 1) * limit;

  const [borrows, total] = await Promise.all([
    Borrow.find(query)
      .populate('book', 'title author isbn category')
      .populate('member', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Borrow.countDocuments(query),
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    borrows,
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
 * Return a borrowed book
 */
const returnBook = async (borrowId, userId) => {
  const borrow = await Borrow.findById(borrowId);

  if (!borrow) {
    const error = new Error('Borrow record not found.');
    error.statusCode = 404;
    throw error;
  }

  // Only the borrowing member or a librarian/admin can return
  if (borrow.member.toString() !== userId) {
    const user = await User.findById(userId);
    if (!['librarian', 'admin'].includes(user.role)) {
      const error = new Error('You are not authorized to return this book.');
      error.statusCode = 403;
      throw error;
    }
  }

  if (borrow.status === 'returned') {
    const error = new Error('This book has already been returned.');
    error.statusCode = 400;
    throw error;
  }

  // Mark as returned
  borrow.status = 'returned';
  borrow.returnedDate = new Date();
  await borrow.save();

  // Restore available copy
  const book = await Book.findById(borrow.book);
  if (book) {
    book.availableCopies += 1;
    await book.save();
  }

  await borrow.populate('member', 'name email');
  await borrow.populate('book', 'title author isbn');

  return { borrow };
};

/**
 * Renew a borrowed book
 */
const renewBook = async (borrowId, userId) => {
  const borrow = await Borrow.findById(borrowId);

  if (!borrow) {
    const error = new Error('Borrow record not found.');
    error.statusCode = 404;
    throw error;
  }

  // Only the borrowing member can renew
  if (borrow.member.toString() !== userId) {
    const error = new Error('You can only renew your own borrowed books.');
    error.statusCode = 403;
    throw error;
  }

  if (borrow.status === 'returned') {
    const error = new Error('Cannot renew a returned book.');
    error.statusCode = 400;
    throw error;
  }

  if (borrow.renewCount >= BORROW_LIMITS.MAX_RENEW_COUNT) {
    const error = new Error(
      `You have reached the maximum renewal limit of ${BORROW_LIMITS.MAX_RENEW_COUNT} times.`
    );
    error.statusCode = 400;
    throw error;
  }

  // Extend due date by 14 days from current due date
  borrow.dueDate = new Date(borrow.dueDate.getTime() + BORROW_LIMITS.RENEW_DAYS * 24 * 60 * 60 * 1000);
  borrow.renewCount += 1;

  // If it was overdue, set back to borrowed
  if (borrow.status === 'overdue') {
    borrow.status = 'borrowed';
  }

  await borrow.save();

  await borrow.populate('member', 'name email');
  await borrow.populate('book', 'title author isbn');

  return { borrow };
};

/**
 * Get overdue borrowings (librarian/admin only)
 */
const getOverdueBorrowings = async ({ page = 1, limit = 10 }) => {
  const query = {
    status: 'overdue',
  };

  const skip = (page - 1) * limit;

  const [borrows, total] = await Promise.all([
    Borrow.find(query)
      .populate('book', 'title author isbn category')
      .populate('member', 'name email phone')
      .sort({ dueDate: 1 })
      .skip(skip)
      .limit(limit),
    Borrow.countDocuments(query),
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    borrows,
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
  borrowBook,
  getBorrowHistory,
  returnBook,
  renewBook,
  getOverdueBorrowings,
};
