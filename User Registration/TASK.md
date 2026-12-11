# User Registration

## 1. Task Name
User Registration

## 2. Objective
Implement secure user registration (`POST /api/auth/register`) with input validation, bcrypt password hashing, duplicate email rejection, and JWT issuance.

## 3. Exact Requirements from the Assessment
- Users must be able to register via `POST /api/auth/register`.
- Store users persistently in MongoDB with hashed passwords using bcrypt.

## 4. What Needs to Be Developed
- `User` Mongoose schema (`name`, `email`, `passwordHash`, `role`, `timestamps`).
- `authService.register()` validating fields, hashing password with `bcrypt`, saving user with `'user'` role, and generating JWT.
- `authController.register()` and `POST /api/auth/register` route.

## 5. Step-by-Step Implementation Plan
1. Write failing Supertest integration tests for registration success, validation errors, duplicate email conflict, and password exclusion from JSON output.
2. Create `User.js` model with unique lowercase email index.
3. Implement `authService.register()` and `authController.register()`.
4. Mount `POST /api/auth/register` and verify all tests pass.

## 6. Files and Components Required
- `backend/src/models/User.js`
- `backend/src/services/authService.js`
- `backend/src/controllers/authController.js`
- `backend/src/routes/authRoutes.js`
- `backend/src/tests/auth.test.js`

## 7. Expected Functionality
- Valid registration returns `201 Created` with `{ success: true, token, user: { id, name, email, role } }`.
- Duplicate email returns `409 Conflict`; invalid/missing input returns `400 Bad Request`.

## 8. Testing Requirements
- Registration integration tests in `backend/src/tests/auth.test.js`.

## 9. Completion Status
In Progress
