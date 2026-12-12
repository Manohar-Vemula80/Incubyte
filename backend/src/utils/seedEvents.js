const dotenv = require('dotenv');
const Event = require('../models/Event');
const { connectDB, disconnectDB } = require('../config/db');

dotenv.config();

function daysFromNow(days, hour = 19) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, 0, 0, 0);
  return date;
}

const SAMPLE_EVENTS = [
  {
    eventCode: 'CON-2026',
    name: 'Neon Horizons Live Concert',
    venue: 'Grand Symphony Arena',
    category: 'concert',
    dateTime: daysFromNow(7, 20),
    ticketPrice: 75,
    seatsAvailable: 120
  },
  {
    eventCode: 'TECH-2026',
    name: 'Global AI & Cloud Summit',
    venue: 'Metro Convention Center',
    category: 'conference',
    dateTime: daysFromNow(14, 10),
    ticketPrice: 149,
    seatsAvailable: 85
  },
  {
    eventCode: 'SPT-2026',
    name: 'Champions League Night',
    venue: 'National Olympic Stadium',
    category: 'sports',
    dateTime: daysFromNow(21, 18),
    ticketPrice: 95,
    seatsAvailable: 8
  },
  {
    eventCode: 'THT-2026',
    name: 'The Phantom Symphony',
    venue: 'Royal Opera House',
    category: 'theatre',
    dateTime: daysFromNow(28, 19),
    ticketPrice: 110,
    seatsAvailable: 42
  },
  {
    eventCode: 'CON-2027',
    name: 'Midnight Jazz & Acoustic',
    venue: 'Blue Note Pavilion',
    category: 'concert',
    dateTime: daysFromNow(35, 21),
    ticketPrice: 55,
    seatsAvailable: 60
  },
  {
    eventCode: 'OTH-2026',
    name: 'Indie Makers Food & Design Fair',
    venue: 'Waterfront Expo Hall',
    category: 'other',
    dateTime: daysFromNow(42, 11),
    ticketPrice: 30,
    seatsAvailable: 200
  }
];

/**
 * Idempotently seeds sample upcoming events without overwriting existing eventCodes.
 */
async function ensureSampleEventsSeeded() {
  let createdCount = 0;
  for (const item of SAMPLE_EVENTS) {
    const existing = await Event.findOne({ eventCode: item.eventCode });
    if (!existing) {
      await Event.create(item);
      createdCount += 1;
    }
  }
  return createdCount;
}

if (require.main === module) {
  (async () => {
    try {
      await connectDB(process.env.MONGODB_URI);
      const created = await ensureSampleEventsSeeded();
      console.log(`Sample events seeded (${created} newly created).`);
      await disconnectDB();
    } catch (error) {
      console.error('Failed to seed sample events:', error.message);
      process.exit(1);
    }
  })();
}

module.exports = { ensureSampleEventsSeeded, SAMPLE_EVENTS };
