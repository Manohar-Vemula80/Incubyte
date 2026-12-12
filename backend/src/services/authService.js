const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');

const SALT_ROUNDS = 10;

function generateToken(user) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new AppError('JWT secret is not configured on the server.', 500);
  }

  return jwt.sign(
    {
      sub: user._id.toString(),
      email: user.email,
      role: user.role
    },
    secret,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

const VALID_ROLES = ['user', 'admin'];

/**
 * Registers a user or admin account (defaults to 'user' when role is omitted).
 */
async function register({ name, email, password, role = 'user' }) {
  if (!name || !email || !password) {
    throw new AppError('Name, email, and password are required.', 400);
  }

  if (typeof password !== 'string' || password.length < 6) {
    throw new AppError('Password must be at least 6 characters long.', 400);
  }

  const normalizedRole = String(role || 'user').trim().toLowerCase();
  if (!VALID_ROLES.includes(normalizedRole)) {
    throw new AppError("Role must be either 'user' or 'admin'.", 400);
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw new AppError('An account with this email already exists.', 409);
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({
    name: String(name).trim(),
    email: normalizedEmail,
    passwordHash,
    role: normalizedRole
  });

  const token = generateToken(user);
  return {
    token,
    user: user.toPublicJSON()
  };
}

/**
 * Authenticates an existing user by email and password and issues a JWT.
 */
async function login({ email, password }) {
  if (!email || !password) {
    throw new AppError('Email and password are required.', 400);
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select('+passwordHash');

  if (!user) {
    throw new AppError('Invalid email or password.', 401);
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    throw new AppError('Invalid email or password.', 401);
  }

  const token = generateToken(user);
  return {
    token,
    user: user.toPublicJSON()
  };
}

module.exports = {
  register,
  login,
  generateToken
};
