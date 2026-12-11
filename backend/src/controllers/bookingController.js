const bookingService = require('../services/bookingService');

async function bookTickets(req, res, next) {
  try {
    const { booking, event } = await bookingService.bookTickets(
      req.user._id,
      req.params.id,
      req.body.tickets
    );
    return res.status(201).json({
      success: true,
      booking,
      event
    });
  } catch (error) {
    return next(error);
  }
}

async function addSeats(req, res, next) {
  try {
    const event = await bookingService.addSeats(req.params.id, req.body.seats);
    return res.status(200).json({
      success: true,
      event
    });
  } catch (error) {
    return next(error);
  }
}

async function getMyBookings(req, res, next) {
  try {
    const bookings = await bookingService.getUserBookings(req.user._id);
    return res.status(200).json({
      success: true,
      bookings
    });
  } catch (error) {
    return next(error);
  }
}

async function cancelBooking(req, res, next) {
  try {
    const booking = await bookingService.cancelBooking(req.user._id, req.params.id);
    return res.status(200).json({
      success: true,
      booking
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  bookTickets,
  addSeats,
  getMyBookings,
  cancelBooking
};
