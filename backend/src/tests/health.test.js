const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');

describe('Health & Database Connectivity', () => {
  it('should connect to real MongoDB and return 200 on GET /api/health', async () => {
    expect(mongoose.connection.readyState).toBe(1);

    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toMatch(/running/i);
  });

  it('should return 404 JSON on unknown route', async () => {
    const res = await request(app).get('/api/unknown-endpoint');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
