# Database Configuration

## 1. Task Name
Database Configuration

## 2. Objective
Configure a persistent MongoDB connection using Mongoose for both runtime execution and isolated integration testing (strictly avoiding in-memory databases).

## 3. Exact Requirements from the Assessment
- "Database: The application must connect to a database (e.g., PostgreSQL, MongoDB, SQLite). An in-memory database is not sufficient."
- Persist Users, Events (unique ID, unique event code, name, venue, category, dateTime, ticketPrice, seatsAvailable), and Bookings (user, event, tickets, totalPrice, bookedAt, status).

## 4. What Needs to Be Developed
- `backend/src/config/db.js`: Reusable `connectDB` and `disconnectDB` helpers using Mongoose.
- `backend/src/tests/setup.js`: Jest global test lifecycle connecting to a dedicated MongoDB test database (`event_ticket_booking_test`), clearing collections between tests, and disconnecting cleanly.
- `backend/src/utils/seedAdmin.js`: Idempotent admin user seeding utility for local verification and evaluation.

## 5. Step-by-Step Implementation Plan
1. Verify local MongoDB daemon is running on `127.0.0.1:27017`.
2. Implement `connectDB` and `disconnectDB` in `backend/src/config/db.js`.
3. Configure `backend/src/tests/setup.js` for clean test isolation against `MONGODB_TEST_URI`.
4. Implement and test `ensureAdminSeeded()` in `backend/src/utils/seedAdmin.js`.

## 6. Files and Components Required
- `backend/src/config/db.js`
- `backend/src/tests/setup.js`
- `backend/src/utils/seedAdmin.js`
- `backend/.env` / `backend/.env.example`

## 7. Expected Functionality
- Reliable connection to MongoDB on startup with clear error logging on failure.
- Clean teardown and collection reset during test execution.

## 8. Testing Requirements
- Verify MongoDB connection opens and closes cleanly during Jest test runs.
- Verify unique index enforcement (e.g. `User.email`, `Event.eventCode`).

## 9. Completion Status
In Progress
