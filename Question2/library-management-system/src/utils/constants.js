const ROLES = {
  MEMBER: 'member',
  LIBRARIAN: 'librarian',
  ADMIN: 'admin',
};

const STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
};

const BORROW_STATUS = {
  BORROWED: 'borrowed',
  RETURNED: 'returned',
  OVERDUE: 'overdue',
};

const BORROW_LIMITS = {
  MAX_BORROWED_BOOKS: 5,
  DEFAULT_BORROW_DAYS: 14,
  RENEW_DAYS: 14,
  MAX_RENEW_COUNT: 3,
};

module.exports = {
  ROLES,
  STATUS,
  BORROW_STATUS,
  BORROW_LIMITS,
};
