const dotenv = require('dotenv');
const app = require('./app');
const { connectDB } = require('./config/db');
const { ensureAdminSeeded } = require('./utils/seedAdmin');

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await ensureAdminSeeded();
    console.log('Default admin account verified');

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { startServer };
