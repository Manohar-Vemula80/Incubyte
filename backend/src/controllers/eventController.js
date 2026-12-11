const eventService = require('../services/eventService');

async function createEvent(req, res, next) {
  try {
    const event = await eventService.createEvent(req.body);
    return res.status(201).json({
      success: true,
      event
    });
  } catch (error) {
    return next(error);
  }
}

async function getEvents(req, res, next) {
  try {
    const includePast = req.query.includePast === 'true';
    const events = await eventService.listUpcomingEvents({ includePast });
    return res.status(200).json({
      success: true,
      events
    });
  } catch (error) {
    return next(error);
  }
}

async function searchEvents(req, res, next) {
  try {
    const events = await eventService.searchEvents(req.query);
    return res.status(200).json({
      success: true,
      events
    });
  } catch (error) {
    return next(error);
  }
}

async function updateEvent(req, res, next) {
  try {
    const event = await eventService.updateEvent(req.params.id, req.body);
    return res.status(200).json({
      success: true,
      event
    });
  } catch (error) {
    return next(error);
  }
}

async function deleteEvent(req, res, next) {
  try {
    await eventService.deleteEvent(req.params.id);
    return res.status(200).json({
      success: true,
      message: 'Event deleted successfully.'
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createEvent,
  getEvents,
  searchEvents,
  updateEvent,
  deleteEvent
};
