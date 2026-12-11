const express = require('express');
const eventController = require('../controllers/eventController');
const bookingController = require('../controllers/bookingController');
const { authenticate, authorizeAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// All event endpoints require authentication
router.use(authenticate);

// Search must be defined before /:id routes
router.get('/search', eventController.searchEvents);
router.get('/', eventController.getEvents);

// Ticket booking and admin seat management
router.post('/:id/book', bookingController.bookTickets);
router.post('/:id/add-seats', authorizeAdmin, bookingController.addSeats);

// Admin-only event management endpoints
router.post('/', authorizeAdmin, eventController.createEvent);
router.put('/:id', authorizeAdmin, eventController.updateEvent);
router.delete('/:id', authorizeAdmin, eventController.deleteEvent);

module.exports = router;
