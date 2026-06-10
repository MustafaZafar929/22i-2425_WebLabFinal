const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const User = require('./src/models/User');
const Book = require('./src/models/Book');

const seedUsers = [
  {
    name: 'System Admin',
    email: 'admin@library.com',
    password: 'Admin@1234',
    role: 'admin',
    status: 'active',
    phone: '1234567890',
    address: 'Admin Office, Library HQ',
  },
  {
    name: 'Chief Librarian',
    email: 'libarian@library.com',
    password: 'Lib@1234',
    role: 'librarian',
    status: 'active',
    phone: '1234567891',
    address: 'Librarian Office, Library HQ',
  },
];

const seedBooks = [
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '978-0-06-112008-4',
    category: 'Fiction',
    description: 'A novel about racial injustice in the Deep South.',
    totalCopies: 5,
    availableCopies: 5,
  },
  {
    title: '1984',
    author: 'George Orwell',
    isbn: '978-0-45-152493-5',
    category: 'Fiction',
    description: 'A dystopian novel set in a totalitarian society.',
    totalCopies: 3,
    availableCopies: 3,
  },
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '978-0-74-327356-5',
    category: 'Fiction',
    description: 'A story of the mysteriously wealthy Jay Gatsby and his love for Daisy Buchanan.',
    totalCopies: 4,
    availableCopies: 4,
  },
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '978-0-13-235088-4',
    category: 'Technology',
    description: 'A handbook of agile software craftsmanship.',
    totalCopies: 2,
    availableCopies: 2,
  },
  {
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    isbn: '978-0-26-203384-8',
    category: 'Technology',
    description: 'A comprehensive textbook on computer algorithms.',
    totalCopies: 3,
    availableCopies: 3,
  },
  {
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    isbn: '978-0-06-231609-7',
    category: 'History',
    description: 'A brief history of humankind.',
    totalCopies: 4,
    availableCopies: 4,
  },
  {
    title: 'The Art of War',
    author: 'Sun Tzu',
    isbn: '978-1-59-030225-5',
    category: 'Philosophy',
    description: 'An ancient Chinese military treatise.',
    totalCopies: 3,
    availableCopies: 3,
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    isbn: '978-0-73-521129-2',
    category: 'Self-Help',
    description: 'An easy and proven way to build good habits and break bad ones.',
    totalCopies: 5,
    availableCopies: 5,
  },
];

const seed = async () => {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      console.error('MONGODB_URI is not defined in .env file');
      process.exit(1);
    }

    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    // Drop orphaned indexes from previous projects (e.g. username_1 unique index)
    try {
      const indexes = await User.collection.indexes();
      for (const idx of indexes) {
        if (idx.name === 'username_1') {
          await User.collection.dropIndex('username_1');
          console.log('Dropped orphaned index: username_1');
        }
      }
    } catch (e) {
      // Index might not exist — ignore
    }

    // Clear existing data
    await User.deleteMany({});
    await Book.deleteMany({});
    console.log('Cleared existing data');

    // Seed users
    for (const userData of seedUsers) {
      const existingUser = await User.findOne({ email: userData.email });
      if (!existingUser) {
        await User.create(userData);
        console.log(`Created user: ${userData.email} (${userData.role})`);
      } else {
        console.log(`User already exists: ${userData.email}`);
      }
    }

    // Seed books
    for (const bookData of seedBooks) {
      const existingBook = await Book.findOne({ isbn: bookData.isbn });
      if (!existingBook) {
        await Book.create(bookData);
        console.log(`Created book: ${bookData.title}`);
      } else {
        console.log(`Book already exists: ${bookData.title}`);
      }
    }

    console.log('\nSeed completed successfully!');
    console.log('\nSeeded Accounts:');
    console.log('----------------');
    console.log('Admin:     admin@library.com / Admin@1234');
    console.log('Librarian: libarian@library.com / Lib@1234');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seed();
