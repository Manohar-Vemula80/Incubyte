const mongoose = require('mongoose');
const Event = require('../models/Event');
const AppError = require('../utils/AppError');

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function validateObjectId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError('Invalid event ID format.', 400);
  }
}

function parseNumberParam(value, fieldName) {
  const num = Number(value);
  if (Number.isNaN(num)) {
    throw new AppError(`Invalid numeric value for ${fieldName}.`, 400);
  }
  return num;
}

function validateEventFields(data, { isUpdate = false } = {}) {
  if (!isUpdate) {
    const requiredFields = [
      'eventCode',
      'name',
      'venue',
      'category',
      'dateTime',
      'ticketPrice',
      'seatsAvailable'
    ];
    for (const field of requiredFields) {
      if (data[field] === undefined || data[field] === null || data[field] === '') {
        throw new AppError(`Field '${field}' is required.`, 400);
      }
    }
  }

  if (data.dateTime !== undefined) {
    const parsedDate = new Date(data.dateTime);
    if (Number.isNaN(parsedDate.getTime())) {
      throw new AppError('Invalid event date and time.', 400);
    }
  }

  if (data.ticketPrice !== undefined) {
    const price = Number(data.ticketPrice);
    if (Number.isNaN(price) || price < 0) {
      throw new AppError('Ticket price must be a non-negative number.', 400);
    }
  }

  if (data.seatsAvailable !== undefined) {
    const seats = Number(data.seatsAvailable);
    if (!Number.isInteger(seats) || seats < 0) {
      throw new AppError('Seats available must be a non-negative whole number.', 400);
    }
  }
}

/**
 * Creates a new event while enforcing unique eventCode.
 */
async function createEvent(payload) {
  validateEventFields(payload);

  const normalizedCode = String(payload.eventCode).trim().toUpperCase();
  const existing = await Event.findOne({ eventCode: normalizedCode });
  if (existing) {
    throw new AppError(
      `Event code '${normalizedCode}' already exists. Each event must have a unique event code.`,
      409
    );
  }

  const event = await Event.create({
    eventCode: normalizedCode,
    name: String(payload.name).trim(),
    venue: String(payload.venue).trim(),
    category: String(payload.category).trim().toLowerCase(),
    dateTime: new Date(payload.dateTime),
    ticketPrice: Number(payload.ticketPrice),
    seatsAvailable: Number(payload.seatsAvailable)
  });

  return event;
}

/**
 * Lists all upcoming events sorted chronologically (or all events if includePast=true for admin views).
 */
async function listUpcomingEvents({ includePast = false } = {}) {
  const filter = includePast ? {} : { dateTime: { $gt: new Date() } };
  return Event.find(filter).sort({ dateTime: 1 });
}

/**
 * Searches events by name, venue, category, date range, and/or price range.
 */
async function searchEvents(query = {}) {
  const filter = {};
  const includePast = query.includePast === 'true' || query.includePast === true;

  if (query.name && String(query.name).trim()) {
    filter.name = { $regex: escapeRegex(String(query.name).trim()), $options: 'i' };
  }

  if (query.venue && String(query.venue).trim()) {
    filter.venue = { $regex: escapeRegex(String(query.venue).trim()), $options: 'i' };
  }

  if (query.category && String(query.category).trim()) {
    filter.category = String(query.category).trim().toLowerCase();
  }

  const dateFilter = {};
  if (query.startDate) {
    const start = new Date(query.startDate);
    if (Number.isNaN(start.getTime())) {
      throw new AppError('Invalid startDate format.', 400);
    }
    dateFilter.$gte = start;
  } else if (!includePast) {
    dateFilter.$gt = new Date();
  }

  if (query.endDate) {
    const endStr = String(query.endDate).trim();
    const end = new Date(endStr);
    if (Number.isNaN(end.getTime())) {
      throw new AppError('Invalid endDate format.', 400);
    }
    // Include the entire day if date-only string (YYYY-MM-DD) is supplied
    if (/^\d{4}-\d{2}-\d{2}$/.test(endStr)) {
      end.setUTCHours(23, 59, 59, 999);
    }
    dateFilter.$lte = end;
  }

  if (Object.keys(dateFilter).length > 0) {
    filter.dateTime = dateFilter;
  }

  const priceFilter = {};
  if (query.minPrice !== undefined && query.minPrice !== '') {
    priceFilter.$gte = parseNumberParam(query.minPrice, 'minPrice');
  }
  if (query.maxPrice !== undefined && query.maxPrice !== '') {
    priceFilter.$lte = parseNumberParam(query.maxPrice, 'maxPrice');
  }
  if (Object.keys(priceFilter).length > 0) {
    filter.ticketPrice = priceFilter;
  }

  return Event.find(filter).sort({ dateTime: 1 });
}

/**
 * Updates an event's details while protecting eventCode uniqueness.
 */
async function updateEvent(id, payload) {
  validateObjectId(id);
  validateEventFields(payload, { isUpdate: true });

  const event = await Event.findById(id);
  if (!event) {
    throw new AppError('Event not found.', 404);
  }

  if (payload.eventCode !== undefined) {
    const normalizedCode = String(payload.eventCode).trim().toUpperCase();
    if (!normalizedCode) {
      throw new AppError('Event code cannot be empty.', 400);
    }
    const duplicate = await Event.findOne({
      eventCode: normalizedCode,
      _id: { $ne: id }
    });
    if (duplicate) {
      throw new AppError(
        `Event code '${normalizedCode}' already exists. Each event must have a unique event code.`,
        409
      );
    }
    event.eventCode = normalizedCode;
  }

  if (payload.name !== undefined) event.name = String(payload.name).trim();
  if (payload.venue !== undefined) event.venue = String(payload.venue).trim();
  if (payload.category !== undefined) {
    event.category = String(payload.category).trim().toLowerCase();
  }
  if (payload.dateTime !== undefined) event.dateTime = new Date(payload.dateTime);
  if (payload.ticketPrice !== undefined) event.ticketPrice = Number(payload.ticketPrice);
  if (payload.seatsAvailable !== undefined) {
    event.seatsAvailable = Number(payload.seatsAvailable);
  }

  await event.save();
  return event;
}

/**
 * Deletes an event by ID.
 */
async function deleteEvent(id) {
  validateObjectId(id);
  const deleted = await Event.findByIdAndDelete(id);
  if (!deleted) {
    throw new AppError('Event not found.', 404);
  }
  return deleted;
}

module.exports = {
  createEvent,
  listUpcomingEvents,
  searchEvents,
  updateEvent,
  deleteEvent
};
