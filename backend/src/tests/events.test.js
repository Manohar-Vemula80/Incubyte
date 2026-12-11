const request = require('supertest');
const app = require('../app');
const Event = require('../models/Event');
const { ensureAdminSeeded } = require('../utils/seedAdmin');

describe('Events API (Protected & Admin CRUD + Search)', () => {
  let adminToken;
  let userToken;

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

    const userRegister = await request(app).post('/api/auth/register').send({
      name: 'Regular User',
      email: 'regular@example.com',
      password: 'Password123!'
    });
    userToken = userRegister.body.token;
  });

  describe('POST /api/events', () => {
    it('should allow admin to create a valid event', async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'CON-2026',
          name: 'Global Tech Summit',
          venue: 'Convention Center',
          category: 'conference',
          dateTime: futureDate(10),
          ticketPrice: 120,
          seatsAvailable: 200
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.event).toMatchObject({
        eventCode: 'CON-2026',
        name: 'Global Tech Summit',
        venue: 'Convention Center',
        category: 'conference',
        ticketPrice: 120,
        seatsAvailable: 200
      });
      expect(res.body.event.id || res.body.event._id).toBeDefined();
    });

    it('should reject non-admin user from creating an event with 403', async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          eventCode: 'USR-001',
          name: 'Unauthorized Event',
          venue: 'Hall A',
          category: 'concert',
          dateTime: futureDate(5),
          ticketPrice: 50,
          seatsAvailable: 100
        });

      expect(res.statusCode).toBe(403);
    });

    it('should reject duplicate eventCode (case-insensitive) with 409', async () => {
      await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'ROCK-101',
          name: 'Rock Night',
          venue: 'Arena',
          category: 'concert',
          dateTime: futureDate(8),
          ticketPrice: 75,
          seatsAvailable: 150
        });

      const dupRes = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'rock-101',
          name: 'Another Rock Night',
          venue: 'Stadium',
          category: 'concert',
          dateTime: futureDate(12),
          ticketPrice: 80,
          seatsAvailable: 100
        });

      expect(dupRes.statusCode).toBe(409);
      expect(dupRes.body.message).toMatch(/event code/i);
    });

    it('should reject negative ticketPrice or non-integer seatsAvailable with 400', async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'BAD-01',
          name: 'Invalid Event',
          venue: 'Hall',
          category: 'theatre',
          dateTime: futureDate(4),
          ticketPrice: -10,
          seatsAvailable: 12.5
        });

      expect(res.statusCode).toBe(400);
    });
  });

  describe('GET /api/events', () => {
    it('should reject unauthenticated request with 401', async () => {
      const res = await request(app).get('/api/events');
      expect(res.statusCode).toBe(401);
    });

    it('should return only upcoming events sorted ascending by dateTime', async () => {
      await Event.create([
        {
          eventCode: 'PAST-1',
          name: 'Past Concert',
          venue: 'Old Hall',
          category: 'concert',
          dateTime: pastDate(3),
          ticketPrice: 40,
          seatsAvailable: 50
        },
        {
          eventCode: 'FUT-2',
          name: 'Later Sports Match',
          venue: 'Grand Stadium',
          category: 'sports',
          dateTime: futureDate(20),
          ticketPrice: 90,
          seatsAvailable: 300
        },
        {
          eventCode: 'FUT-1',
          name: 'Sooner Theatre Play',
          venue: 'City Theatre',
          category: 'theatre',
          dateTime: futureDate(5),
          ticketPrice: 60,
          seatsAvailable: 80
        }
      ]);

      const res = await request(app)
        .get('/api/events')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.events).toHaveLength(2);
      expect(res.body.events[0].eventCode).toBe('FUT-1');
      expect(res.body.events[1].eventCode).toBe('FUT-2');
    });
  });

  describe('GET /api/events/search', () => {
    beforeEach(async () => {
      await Event.create([
        {
          eventCode: 'SRCH-1',
          name: 'Coldplay Live Tour',
          venue: 'Wembley Stadium',
          category: 'concert',
          dateTime: futureDate(5),
          ticketPrice: 150,
          seatsAvailable: 100
        },
        {
          eventCode: 'SRCH-2',
          name: 'AI Developers Conference',
          venue: 'Moscone Center',
          category: 'conference',
          dateTime: futureDate(15),
          ticketPrice: 300,
          seatsAvailable: 250
        },
        {
          eventCode: 'SRCH-3',
          name: 'Champions League Final',
          venue: 'Wembley Stadium',
          category: 'sports',
          dateTime: futureDate(25),
          ticketPrice: 220,
          seatsAvailable: 500
        }
      ]);
    });

    it('should filter by name, venue, category, date range, and price range', async () => {
      const byName = await request(app)
        .get('/api/events/search?name=coldplay')
        .set('Authorization', `Bearer ${userToken}`);
      expect(byName.statusCode).toBe(200);
      expect(byName.body.events).toHaveLength(1);
      expect(byName.body.events[0].eventCode).toBe('SRCH-1');

      const byVenue = await request(app)
        .get('/api/events/search?venue=wembley')
        .set('Authorization', `Bearer ${userToken}`);
      expect(byVenue.body.events).toHaveLength(2);

      const byCategory = await request(app)
        .get('/api/events/search?category=conference')
        .set('Authorization', `Bearer ${userToken}`);
      expect(byCategory.body.events).toHaveLength(1);
      expect(byCategory.body.events[0].eventCode).toBe('SRCH-2');

      const byPrice = await request(app)
        .get('/api/events/search?minPrice=160&maxPrice=250')
        .set('Authorization', `Bearer ${userToken}`);
      expect(byPrice.body.events).toHaveLength(1);
      expect(byPrice.body.events[0].eventCode).toBe('SRCH-3');

      const byDate = await request(app)
        .get(`/api/events/search?startDate=${futureDate(10)}&endDate=${futureDate(20)}`)
        .set('Authorization', `Bearer ${userToken}`);
      expect(byDate.body.events).toHaveLength(1);
      expect(byDate.body.events[0].eventCode).toBe('SRCH-2');
    });
  });

  describe('PUT /api/events/:id & DELETE /api/events/:id', () => {
    let eventA;
    let eventB;

    beforeEach(async () => {
      eventA = await Event.create({
        eventCode: 'UPD-1',
        name: 'Original Show',
        venue: 'Main Hall',
        category: 'theatre',
        dateTime: futureDate(7),
        ticketPrice: 50,
        seatsAvailable: 100
      });
      eventB = await Event.create({
        eventCode: 'UPD-2',
        name: 'Second Show',
        venue: 'Side Hall',
        category: 'concert',
        dateTime: futureDate(9),
        ticketPrice: 70,
        seatsAvailable: 80
      });
    });

    it('should allow admin to update an event and keep its own eventCode', async () => {
      const res = await request(app)
        .put(`/api/events/${eventA._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'UPD-1',
          name: 'Updated Show Name',
          ticketPrice: 65
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.event.name).toBe('Updated Show Name');
      expect(res.body.event.ticketPrice).toBe(65);
    });

    it('should reject updating eventCode to another existing event code with 409', async () => {
      const res = await request(app)
        .put(`/api/events/${eventA._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'UPD-2'
        });

      expect(res.statusCode).toBe(409);
    });

    it('should reject non-admin update or delete with 403', async () => {
      const updRes = await request(app)
        .put(`/api/events/${eventA._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ name: 'Hacked' });
      expect(updRes.statusCode).toBe(403);

      const delRes = await request(app)
        .delete(`/api/events/${eventA._id}`)
        .set('Authorization', `Bearer ${userToken}`);
      expect(delRes.statusCode).toBe(403);
    });

    it('should allow admin to delete an event', async () => {
      const res = await request(app)
        .delete(`/api/events/${eventB._id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      const found = await Event.findById(eventB._id);
      expect(found).toBeNull();
    });
  });
});
