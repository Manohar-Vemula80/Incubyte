const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
const User = require('../models/User');
const { connectDB, disconnectDB } = require('../config/db');

dotenv.config();

/**
 * Idempotently ensures at least one default administrator account exists.
 */
async function ensureAdminSeeded() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@eventbook.com').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
  const adminName = process.env.ADMIN_NAME || 'System Admin';

  const existing = await User.findOne({ email: adminEmail });
  if (existing) {
    if (existing.role !== 'admin') {
      existing.role = 'admin';
      await existing.save();
    }
    return existing;
  }

  const passwordHash = await bcrypt.hash(adminPassword, 10);
  return User.create({
    name: adminName,
    email: adminEmail,
    passwordHash,
    role: 'admin'
  });
}

if (require.main === module) {
  (async () => {
    try {
      await connectDB(process.env.MONGODB_URI);
      const admin = await ensureAdminSeeded();
      console.log(`Admin user ready: ${admin.email}`);
      await disconnectDB();
    } catch (error) {
      console.error('Failed to seed admin:', error.message);
      process.exit(1);
    }
  })();
}

module.exports = { ensureAdminSeeded };
