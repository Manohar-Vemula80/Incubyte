const request = require('supertest');
const app = require('../app');
const User = require('../models/User');
const { ensureAdminSeeded } = require('../utils/seedAdmin');

describe('Auth & RBAC API', () => {
  describe('POST /api/auth/register', () => {
    it('should register a new user with hashed password and return a JWT', async () => {
      const res = await request(app).post('/api/auth/register').send({
        name: 'Alice Johnson',
        email: 'alice@example.com',
        password: 'Password123!'
      });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.token).toBeDefined();
      expect(res.body.user).toMatchObject({
        name: 'Alice Johnson',
        email: 'alice@example.com',
        role: 'user'
      });
      expect(res.body.user.passwordHash).toBeUndefined();

      const savedUser = await User.findOne({ email: 'alice@example.com' });
      expect(savedUser).not.toBeNull();
      expect(savedUser.passwordHash).not.toBe('Password123!');
    });

    it('should allow registering as admin when role is explicitly set to admin', async () => {
      const res = await request(app).post('/api/auth/register').send({
        name: 'New Admin',
        email: 'newadmin@example.com',
        password: 'Password123!',
        role: 'admin'
      });

      expect(res.statusCode).toBe(201);
      expect(res.body.user.role).toBe('admin');
    });

    it('should reject invalid role values during registration with 400', async () => {
      const res = await request(app).post('/api/auth/register').send({
        name: 'Invalid Role User',
        email: 'badrole@example.com',
        password: 'Password123!',
        role: 'superadmin'
      });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should reject duplicate email registration with 409', async () => {
      await request(app).post('/api/auth/register').send({
        name: 'Alice',
        email: 'dup@example.com',
        password: 'Password123!'
      });

      const res = await request(app).post('/api/auth/register').send({
        name: 'Alice Two',
        email: 'DUP@example.com',
        password: 'Password123!'
      });

      expect(res.statusCode).toBe(409);
      expect(res.body.success).toBe(false);
    });

    it('should reject invalid email or short password with 400', async () => {
      const res = await request(app).post('/api/auth/register').send({
        name: 'Bob',
        email: 'not-an-email',
        password: '123'
      });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      await request(app).post('/api/auth/register').send({
        name: 'John Doe',
        email: 'john@example.com',
        password: 'SecretPassword1!'
      });
    });

    it('should login with valid credentials and return JWT token', async () => {
      const res = await request(app).post('/api/auth/login').send({
        email: 'john@example.com',
        password: 'SecretPassword1!'
      });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.token).toBeDefined();
      expect(res.body.user.email).toBe('john@example.com');
      expect(res.body.user.passwordHash).toBeUndefined();
    });

    it('should reject incorrect password with 401', async () => {
      const res = await request(app).post('/api/auth/login').send({
        email: 'john@example.com',
        password: 'WrongPassword!'
      });

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it('should reject unregistered email with 401', async () => {
      const res = await request(app).post('/api/auth/login').send({
        email: 'nobody@example.com',
        password: 'SecretPassword1!'
      });

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it('should reject missing email or password with 400', async () => {
      const res = await request(app).post('/api/auth/login').send({
        email: 'john@example.com'
      });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/auth/me & Admin Seeding', () => {
    it('should reject requests without Bearer token with 401', async () => {
      const res = await request(app).get('/api/auth/me');
      expect(res.statusCode).toBe(401);
    });

    it('should reject malformed Bearer token with 401', async () => {
      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer invalid.jwt.token');
      expect(res.statusCode).toBe(401);
    });

    it('should return current user profile for valid JWT', async () => {
      const registerRes = await request(app).post('/api/auth/register').send({
        name: 'Profile User',
        email: 'profile@example.com',
        password: 'Password123!'
      });

      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${registerRes.body.token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.user.email).toBe('profile@example.com');
    });

    it('should seed default admin idempotently and allow admin login', async () => {
      await ensureAdminSeeded();
      await ensureAdminSeeded();

      const adminCount = await User.countDocuments({ role: 'admin' });
      expect(adminCount).toBe(1);

      const loginRes = await request(app).post('/api/auth/login').send({
        email: process.env.ADMIN_EMAIL || 'admin@eventbook.com',
        password: process.env.ADMIN_PASSWORD || 'Admin@123'
      });

      expect(loginRes.statusCode).toBe(200);
      expect(loginRes.body.user.role).toBe('admin');
    });
  });
});
