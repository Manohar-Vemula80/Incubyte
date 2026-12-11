const dotenv = require('dotenv');
const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('../config/db');

dotenv.config();

const TEST_URI =
  process.env.MONGODB_TEST_URI ||
  'mongodb://127.0.0.1:27017/event_ticket_booking_test';

beforeAll(async () => {
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_jwt_secret_key';
  process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1d';
  await connectDB(TEST_URI);
  // Ensure unique indexes are built before tests run
  const modelNames = mongoose.modelNames();
  await Promise.all(modelNames.map((name) => mongoose.model(name).syncIndexes()));
});

afterEach(async () => {
  const { collections } = mongoose.connection;
  for (const key of Object.keys(collections)) {
    await collections[key].deleteMany({});
  }
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await disconnectDB();
});
