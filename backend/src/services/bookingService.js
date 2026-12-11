const mongoose = require('mongoose');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const AppError = require('../utils/AppError');

function assertValidObjectId(id, label = 'identifier') {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(`Invalid ${label} format.`, 400);
  }
}

function assertPositiveWholeNumber(value, fieldName) {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1) {
    throw new AppError(`${fieldName} must be a whole number of at least 1.`, 400);
  }
}

/**
 * Books tickets for an upcoming event using atomic conditional seat decrement.
 * Guarantees seatsAvailable never goes negative and past events cannot be booked.
 */
async function bookTickets(userId, eventId, tickets) {
  assertValidObjectId(eventId, 'event ID');
  assertPositiveWholeNumber(tickets, 'Number of tickets');

  const now = new Date();
  const updatedEvent = await Event.findOneAndUpdate(
    {
      _id: eventId,
      dateTime: { $gt: now },
      seatsAvailable: { $gte: tickets }
    },
    {
      $inc: { seatsAvailable: -tickets }
    },
    { new: true }
  );

  if (!updatedEvent) {
    const existingEvent = await Event.findById(eventId);
    if (!existingEvent) {
      throw new AppError('Event not found.', 404);
    }
    if (existingEvent.dateTime <= now) {
      throw new AppError('Cannot book tickets for an event that has already started or passed.', 400);
    }
    throw new AppError(
      `Not enough seats available. Requested ${tickets}, but only ${existingEvent.seatsAvailable} seat(s) left.`,
      400
    );
  }

  // Snapshot total price using ticketPrice at the time of booking
  const totalPrice = Number((updatedEvent.ticketPrice * tickets).toFixed(2));

  try {
    const booking = await Booking.create({
      user: userId,
      event: updatedEvent._id,
      tickets,
      totalPrice,
      bookedAt: now,
      status: 'confirmed'
    });

    await booking.populate('event');
    return {
      booking,
      event: updatedEvent
    };
  } catch (error) {
    // Compensate seat deduction if booking record creation unexpectedly fails
    await Event.findByIdAndUpdate(eventId, { $inc: { seatsAvailable: tickets } });
    throw error;
  }
}

/**
 * Adds seats to an event (Admin only).
 */
async function addSeats(eventId, seats) {
  assertValidObjectId(eventId, 'event ID');
  assertPositiveWholeNumber(seats, 'Seats to add');

  const event = await Event.findByIdAndUpdate(
    eventId,
    { $inc: { seatsAvailable: seats } },
    { new: true, runValidators: true }
  );

  if (!event) {
    throw new AppError('Event not found.', 404);
  }

  return event;
}

/**
 * Lists all bookings belonging to the authenticated user, newest first.
 */
async function getUserBookings(userId) {
  return Booking.find({ user: userId })
    .populate('event')
    .sort({ bookedAt: -1 });
}

/**
 * Cancels a confirmed booking if owned by the requesting user and before event start time.
 * Atomically transitions status to 'cancelled' and returns seats to the event.
 */
async function cancelBooking(userId, bookingId) {
  assertValidObjectId(bookingId, 'booking ID');

  const existingBooking = await Booking.findById(bookingId).populate('event');
  if (!existingBooking) {
    throw new AppError('Booking not found.', 404);
  }

  if (existingBooking.user.toString() !== userId.toString()) {
    throw new AppError('Only the user who made this booking can cancel it.', 403);
  }

  if (existingBooking.status === 'cancelled') {
    throw new AppError('This booking has already been cancelled.', 400);
  }

  if (existingBooking.event && existingBooking.event.dateTime <= new Date()) {
    throw new AppError('Cannot cancel a booking after the event has started or passed.', 400);
  }

  const cancelledBooking = await Booking.findOneAndUpdate(
    {
      _id: bookingId,
      user: userId,
      status: 'confirmed'
    },
    {
      $set: {
        status: 'cancelled',
        cancelledAt: new Date()
      }
    },
    { new: true }
  ).populate('event');

  if (!cancelledBooking) {
    throw new AppError('This booking has already been cancelled.', 400);
  }

  if (cancelledBooking.event) {
    await Event.findByIdAndUpdate(cancelledBooking.event._id, {
      $inc: { seatsAvailable: cancelledBooking.tickets }
    });
  }

  return cancelledBooking;
}

module.exports = {
  bookTickets,
  addSeats,
  getUserBookings,
  cancelBooking
};
