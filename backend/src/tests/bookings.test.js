const request = require('supertest');
const app = require('../app');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const { ensureAdminSeeded } = require('../utils/seedAdmin');

describe('Bookings & Seat Availability API', () => {
  let adminToken;
  let userToken;
  let otherUserToken;
  let upcomingEvent;
  let pastEvent;

  const futureDate = (daysAhead) => {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString();
  };

  const pastDate = (daysAgo) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d.toISOString();
  };

  beforeEach(async () => {
    await ensureAdminSeeded();
    const adminLogin = await request(app).post('/api/auth/login').send({
      email: process.env.ADMIN_EMAIL || 'admin@eventbook.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123'
    });
    adminToken = adminLogin.body.token;

    const user1 = await request(app).post('/api/auth/register').send({
      name: 'Alice Booker',
      email: 'alice.booker@example.com',
      password: 'Password123!'
    });
    userToken = user1.body.token;

    const user2 = await request(app).post('/api/auth/register').send({
      name: 'Bob Viewer',
      email: 'bob.viewer@example.com',
      password: 'Password123!'
    });
    otherUserToken = user2.body.token;

    upcomingEvent = await Event.create({
      eventCode: 'BOOK-101',
      name: 'Symphony Night',
      venue: 'Royal Hall',
      category: 'concert',
      dateTime: futureDate(10),
      ticketPrice: 125,
      seatsAvailable: 10
    });

    pastEvent = await Event.create({
      eventCode: 'PAST-101',
      name: 'Yesterday Expo',
      venue: 'Old Expo Center',
      category: 'conference',
      dateTime: pastDate(1),
      ticketPrice: 50,
      seatsAvailable: 20
    });
  });

  describe('POST /api/events/:id/book', () => {
    it('should book tickets, decrease seatsAvailable, and store totalPrice snapshot', async () => {
      const res = await request(app)
        .post(`/api/events/${upcomingEvent._id}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 3 });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.booking).toMatchObject({
        tickets: 3,
        totalPrice: 375,
        status: 'confirmed'
      });
      expect(res.body.booking.bookedAt).toBeDefined();

      const updatedEvent = await Event.findById(upcomingEvent._id);
      expect(updatedEvent.seatsAvailable).toBe(7);

      // Even if admin updates ticketPrice later, existing booking keeps price at booking time
      await request(app)
        .put(`/api/events/${upcomingEvent._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ ticketPrice: 200 });

      const storedBooking = await Booking.findById(res.body.booking.id || res.body.booking._id);
      expect(storedBooking.totalPrice).toBe(375);
    });

    it('should reject zero, negative, or fractional ticket counts without altering seatsAvailable', async () => {
      for (const invalidTickets of [0, -2, 1.5, 'two', null]) {
        const res = await request(app)
          .post(`/api/events/${upcomingEvent._id}/book`)
          .set('Authorization', `Bearer ${userToken}`)
          .send({ tickets: invalidTickets });

        expect(res.statusCode).toBe(400);
      }

      const untouchedEvent = await Event.findById(upcomingEvent._id);
      expect(untouchedEvent.seatsAvailable).toBe(10);
    });

    it('should reject booking more tickets than seatsAvailable without altering seatsAvailable', async () => {
      const res = await request(app)
        .post(`/api/events/${upcomingEvent._id}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 11 });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toMatch(/seats/i);

      const untouchedEvent = await Event.findById(upcomingEvent._id);
      expect(untouchedEvent.seatsAvailable).toBe(10);
    });

    it('should reject booking tickets for a past event with 400', async () => {
      const res = await request(app)
        .post(`/api/events/${pastEvent._id}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 2 });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toMatch(/past|started/i);

      const untouchedPast = await Event.findById(pastEvent._id);
      expect(untouchedPast.seatsAvailable).toBe(20);
    });
  });

  describe('POST /api/events/:id/add-seats', () => {
    it('should allow admin to add seats to an event', async () => {
      const res = await request(app)
        .post(`/api/events/${upcomingEvent._id}/add-seats`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ seats: 50 });

      expect(res.statusCode).toBe(200);
      expect(res.body.event.seatsAvailable).toBe(60);
    });

    it('should reject non-admin user from adding seats with 403', async () => {
      const res = await request(app)
        .post(`/api/events/${upcomingEvent._id}/add-seats`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ seats: 25 });

      expect(res.statusCode).toBe(403);
    });

    it('should reject invalid seat count (<= 0 or non-integer) with 400', async () => {
      const res = await request(app)
        .post(`/api/events/${upcomingEvent._id}/add-seats`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ seats: 0 });

      expect(res.statusCode).toBe(400);
    });
  });

  describe('GET /api/bookings/me', () => {
    it('should return only the logged-in user bookings populated with event details', async () => {
      await request(app)
        .post(`/api/events/${upcomingEvent._id}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 2 });

      await request(app)
        .post(`/api/events/${upcomingEvent._id}/book`)
        .set('Authorization', `Bearer ${otherUserToken}`)
        .send({ tickets: 4 });

      const res = await request(app)
        .get('/api/bookings/me')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.bookings).toHaveLength(1);
      expect(res.body.bookings[0].tickets).toBe(2);
      expect(res.body.bookings[0].totalPrice).toBe(250);
      expect(res.body.bookings[0].event.eventCode).toBe('BOOK-101');
    });
  });

  describe('POST /api/bookings/:id/cancel', () => {
    let bookingId;

    beforeEach(async () => {
      const bookRes = await request(app)
        .post(`/api/events/${upcomingEvent._id}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 4 });
      bookingId = bookRes.body.booking.id || bookRes.body.booking._id;
    });

    it('should allow the booking owner to cancel before event starts and return seats', async () => {
      const res = await request(app)
        .post(`/api/bookings/${bookingId}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.booking.status).toBe('cancelled');

      const refreshedEvent = await Event.findById(upcomingEvent._id);
      expect(refreshedEvent.seatsAvailable).toBe(10);
    });

    it('should reject cancelling the same booking twice with 400 and not double-return seats', async () => {
      await request(app)
        .post(`/api/bookings/${bookingId}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      const secondCancel = await request(app)
        .post(`/api/bookings/${bookingId}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(secondCancel.statusCode).toBe(400);
      expect(secondCancel.body.message).toMatch(/already.*cancelled/i);

      const refreshedEvent = await Event.findById(upcomingEvent._id);
      expect(refreshedEvent.seatsAvailable).toBe(10);
    });

    it('should forbid another user or admin who did not make the booking from cancelling it', async () => {
      const otherUserRes = await request(app)
        .post(`/api/bookings/${bookingId}/cancel`)
        .set('Authorization', `Bearer ${otherUserToken}`);
      expect(otherUserRes.statusCode).toBe(403);

      const adminRes = await request(app)
        .post(`/api/bookings/${bookingId}/cancel`)
        .set('Authorization', `Bearer ${adminToken}`);
      expect(adminRes.statusCode).toBe(403);
    });

    it('should reject cancellation if the event has already started or passed', async () => {
      // Simulate event time moving into the past
      await Event.findByIdAndUpdate(upcomingEvent._id, {
        dateTime: pastDate(1)
      });

      const res = await request(app)
        .post(`/api/bookings/${bookingId}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toMatch(/started|past/i);
    });
  });
});
