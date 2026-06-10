const mongoose = require('mongoose');

const borrowSchema = new mongoose.Schema(
  {
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Member reference is required'],
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: [true, 'Book reference is required'],
    },
    borrowDate: {
      type: Date,
      default: Date.now,
    },
    dueDate: {
      type: Date,
      required: [true, 'Due date is required'],
    },
    returnedDate: {
      type: Date,
      default: null,
    },
    renewCount: {
      type: Number,
      default: 0,
      min: [0, 'Renew count cannot be negative'],
      max: [3, 'Cannot renew more than 3 times'],
    },
    status: {
      type: String,
      enum: {
        values: ['borrowed', 'returned', 'overdue'],
        message: 'Status must be borrowed, returned, or overdue',
      },
      default: 'borrowed',
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
borrowSchema.index({ member: 1, status: 1 });
borrowSchema.index({ book: 1, status: 1 });
borrowSchema.index({ dueDate: 1, status: 1 });

borrowSchema.methods.toJSON = function () {
  const borrow = this.toObject();
  delete borrow.__v;
  return borrow;
};

const Borrow = mongoose.model('Borrow', borrowSchema);

module.exports = Borrow;
