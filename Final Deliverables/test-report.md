# Test Report — Event Ticket Booking System

## Summary

| Suite | Runner | Suites | Tests | Status |
| :--- | :--- | :---: | :---: | :--- |
| Backend API & Business Rules (Real MongoDB) | Jest + Supertest | 4 / 4 | 37 / 37 | **PASS** |
| Frontend React SPA | Jest + React Testing Library | 4 / 4 | 9 / 9 | **PASS** |
| Live Browser E2E Verification (`http://localhost:5173`) | Headless Chrome + Express + MongoDB | 1 / 1 | All Flows | **PASS** |

**Total Automated Unit & Integration Tests:** **46 / 46 Passed (0 Failed, 0 Skipped)**

---

## 1. Backend Test Suite Output (`cd backend && npm run test:coverage`)

```text
> event-ticket-booking-backend@1.0.0 test:coverage
> jest --runInBand --coverage

PASS src/tests/bookings.test.js (8.118 s)
  Bookings & Seat Availability API
    POST /api/events/:id/book
      √ should book tickets, decrease seatsAvailable, and store totalPrice snapshot (505 ms)
      √ should reject zero, negative, or fractional ticket counts without altering seatsAvailable (421 ms)
      √ should reject booking more tickets than seatsAvailable without altering seatsAvailable (344 ms)
      √ should reject booking tickets for a past event with 400 (351 ms)
    POST /api/events/:id/add-seats
      √ should allow admin to add seats to an event (366 ms)
      √ should reject non-admin user from adding seats with 403 (411 ms)
      √ should reject invalid seat count (<= 0 or non-integer) with 400 (374 ms)
    GET /api/bookings/me
      √ should return only the logged-in user bookings populated with event details (385 ms)
    POST /api/bookings/:id/cancel
      √ should allow the booking owner to cancel before event starts and return seats (389 ms)
      √ should reject cancelling the same booking twice with 400 and not double-return seats (514 ms)
      √ should forbid another user or admin who did not make the booking from cancelling it (371 ms)
      √ should reject cancellation if the event has already started or passed (383 ms)

PASS src/tests/auth.test.js
  Auth & RBAC API
    POST /api/auth/register
      √ should register a new user with hashed password and return a JWT (159 ms)
      √ should always assign user role even if admin role is passed in public registration (106 ms)
      √ should reject duplicate email registration with 409 (98 ms)
      √ should reject invalid email or short password with 400 (8 ms)
    POST /api/auth/login
      √ should login with valid credentials and return JWT token (199 ms)
      √ should reject incorrect password with 401 (172 ms)
      √ should reject unregistered email with 401 (88 ms)
      √ should reject missing email or password with 400 (83 ms)
    GET /api/auth/me & Admin Seeding
      √ should reject requests without Bearer token with 401 (7 ms)
      √ should reject malformed Bearer token with 401 (6 ms)
      √ should return current user profile for valid JWT (94 ms)
      √ should seed default admin idempotently and allow admin login (169 ms)

PASS src/tests/events.test.js
  Events API (Protected & Admin CRUD + Search)
    POST /api/events
      √ should allow admin to create a valid event (284 ms)
      √ should reject non-admin user from creating an event with 403 (241 ms)
      √ should reject duplicate eventCode (case-insensitive) with 409 (278 ms)
      √ should reject negative ticketPrice or non-integer seatsAvailable with 400 (266 ms)
    GET /api/events
      √ should reject unauthenticated request with 401 (239 ms)
      √ should return only upcoming events sorted ascending by dateTime (244 ms)
    GET /api/events/search
      √ should filter by name, venue, category, date range, and price range (310 ms)
    PUT /api/events/:id & DELETE /api/events/:id
      √ should allow admin to update an event and keep its own eventCode (265 ms)
      √ should reject updating eventCode to another existing event code with 409 (241 ms)
      √ should reject non-admin update or delete with 403 (257 ms)
      √ should allow admin to delete an event (273 ms)

PASS src/tests/health.test.js
  Health & Database Connectivity
    √ should connect to real MongoDB and return 200 on GET /api/health (13 ms)
    √ should return 404 JSON on unknown route (7 ms)

-----------------------|---------|----------|---------|---------|------------------------------------------------
File                   | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s                              
-----------------------|---------|----------|---------|---------|------------------------------------------------
All files              |   86.04 |    72.05 |   95.45 |   86.64 |                                                
 src                   |     100 |      100 |     100 |     100 |                                                
  app.js               |     100 |      100 |     100 |     100 |                                                
 src/config            |      80 |    42.85 |     100 |      80 |                                                
  db.js                |      80 |    42.85 |     100 |      80 | 9,13                                           
 src/controllers       |    92.3 |      100 |     100 |    92.3 |                                                
  authController.js    |     100 |      100 |     100 |     100 |                                                
  bookingController.js |   94.44 |      100 |     100 |   94.44 | 40                                             
  eventController.js   |   86.95 |      100 |     100 |   86.95 | 24,36,60                                       
 src/middleware        |   68.88 |    57.14 |      75 |   70.45 |                                                
  authMiddleware.js    |   90.47 |    83.33 |     100 |   90.47 | 17,24                                          
  errorHandler.js      |      50 |    43.47 |      50 |   52.17 | 11-13,20-22,27-28,38-39,43                     
 src/models            |     100 |      100 |     100 |     100 |                                                
  Booking.js           |     100 |      100 |     100 |     100 |                                                
  Event.js             |     100 |      100 |     100 |     100 |                                                
  User.js              |     100 |      100 |     100 |     100 |                                                
 src/routes            |     100 |      100 |     100 |     100 |                                                
  authRoutes.js        |     100 |      100 |     100 |     100 |                                                
  bookingRoutes.js     |     100 |      100 |     100 |     100 |                                                
  eventRoutes.js       |     100 |      100 |     100 |     100 |                                                
 src/services          |   87.09 |    78.52 |     100 |   87.91 |                                                
  authService.js       |   93.93 |    86.95 |     100 |   93.93 | 11,30                                          
  bookingService.js    |      86 |    76.66 |     100 |      86 | 8,42,73-74,92,116,147                          
  eventService.js      |   85.43 |    77.08 |     100 |   86.86 | 11,18,36,44,58,122,133,137,169,175,193,198,212 
 src/utils             |   67.74 |    53.84 |   66.66 |   67.74 |                                                
  AppError.js          |     100 |        0 |     100 |     100 | 5                                              
  seedAdmin.js         |   61.53 |    58.33 |      50 |   61.53 | 19-20,35-43                                    
-----------------------|---------|----------|---------|---------|------------------------------------------------
Test Suites: 4 passed, 4 total
Tests:       37 passed, 37 total
Snapshots:   0 total
Time:        16.902 s, estimated 24 s
Ran all test suites.
```

---

## 2. Frontend Test Suite Output (`cd frontend && npm test`)

```text
> event-ticket-booking-frontend@1.0.0 test
> jest --verbose

PASS src/__tests__/MyBookingsPage.test.jsx
  My Bookings Page
    √ renders bookings and only allows Cancel on confirmed upcoming bookings

PASS src/__tests__/EventsDashboard.test.jsx (7.859 s)
  Events Dashboard & Booking Flow
    √ renders upcoming events and disables Book button when sold out or started (805 ms)
    √ searches and filters events via search API (519 ms)
    √ opens booking modal, selects ticket count, and submits booking (492 ms)

PASS src/__tests__/AuthPages.test.jsx (8.926 s)
  Authentication Pages (Login & Register)
    √ renders login form, submits credentials, and stores user session (1343 ms)
    √ displays error message when login fails (658 ms)
    √ renders register form and submits new user registration (893 ms)

PASS src/__tests__/AdminDashboard.test.jsx
  Admin Dashboard Page
    √ allows admin to create an event, add seats, and delete an event (2988 ms)
    √ denies access to non-admin users (12 ms)

Test Suites: 4 passed, 4 total
Tests:       9 passed, 9 total
Snapshots:   0 total
Time:        15.237 s
Ran all test suites.
```

---

## 3. Live End-to-End Verification (Headless Chrome + Express + MongoDB)

Verified end-to-end against `http://localhost:5173`, `http://localhost:5000`, and `mongodb://127.0.0.1:27017/event_ticket_booking`:
1. Admin login (`admin@eventbook.com`) and event creation (`ROCK-2026`, `TECH-2026`, `GOAL-2027`, `PLAY-2027`).
2. Admin `Add Seats` (+10 seats on `ROCK-2026` -> 50 seats available).
3. Regular user registration (`Sarah Connor`) and redirect to Upcoming Events dashboard.
4. Sold-out event (`PLAY-2027`, 0 seats) rendered with disabled `Sold Out` button.
5. Category filter (`Concert`) + `Reset` returning expected subsets.
6. Booking 2 tickets for `ROCK-2026` ($170.00 total) reducing available seats from 50 to 48.
7. Viewing `My Bookings` with `CONFIRMED` status and cancelling booking, restoring `ROCK-2026` seats to 50.
