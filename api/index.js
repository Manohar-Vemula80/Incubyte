const dotenv = require('dotenv');
const app = require('../backend/src/app');
const { connectDB } = require('../backend/src/config/db');
const { ensureAdminSeeded } = require('../backend/src/utils/seedAdmin');
const { ensureSampleEventsSeeded } = require('../backend/src/utils/seedEvents');

dotenv.config();

let initPromise = null;

async function ensureInitialized() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI environment variable is not configured on Vercel.');
  }

  if (!initPromise) {
    initPromise = (async () => {
      await connectDB(process.env.MONGODB_URI);
      await ensureAdminSeeded();
      await ensureSampleEventsSeeded();
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }

  return initPromise;
}

module.exports = async (req, res) => {
  try {
    await ensureInitialized();
    return app(req, res);
  } catch (error) {
    console.error('Vercel API initialization error:', error.message);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server initialization failed.'
    });
  }
};
