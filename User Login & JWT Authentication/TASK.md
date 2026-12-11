# User Login & JWT Authentication

## 1. Task Name
User Login & JWT Authentication

## 2. Objective
Implement user login (`POST /api/auth/login`) and JWT bearer token verification middleware (`authenticate`) to secure protected API routes.

## 3. Exact Requirements from the Assessment
- Users must be able to log in via `POST /api/auth/login`.
- Implement token-based authentication (JWT) to secure protected Events and Bookings API endpoints.

## 4. What Needs to Be Developed
- `authService.login()` verifying email and bcrypt password hash and signing a JWT containing `{ sub, email, role }`.
- `GET /api/auth/me` endpoint returning the authenticated user's profile.
- `authenticate` middleware extracting Bearer tokens, verifying signatures, and loading the current user.

## 5. Step-by-Step Implementation Plan
1. Write failing Supertest tests for valid login, invalid password, unknown email, missing credentials, and Bearer token verification.
2. Implement `authService.login()`, `authController.login()`, `authController.getMe()`, and `authenticate` middleware.
3. Verify all login and JWT middleware tests pass.

## 6. Files and Components Required
- `backend/src/services/authService.js`
- `backend/src/controllers/authController.js`
- `backend/src/middleware/authMiddleware.js`
- `backend/src/routes/authRoutes.js`
- `backend/src/tests/auth.test.js`

## 7. Expected Functionality
- Valid login returns `200 OK` with JWT token and user profile.
- Invalid credentials return `401 Unauthorized`; missing/invalid Bearer tokens on protected routes return `401 Unauthorized`.

## 8. Testing Requirements
- Login and JWT verification tests in `backend/src/tests/auth.test.js`.

## 9. Completion Status
In Progress
