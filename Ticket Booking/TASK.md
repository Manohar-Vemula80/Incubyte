# Ticket Booking

## 1. Task Name
Ticket Booking

## 2. Objective
Implement protected ticket booking (`POST /api/events/:id/book`) enforcing ticket count validation, past-event prevention, seat availability checks, and accurate booking record creation.

## 3. Exact Requirements from the Assessment
- Endpoint: `POST /api/events/:id/book` (Protected). Request body: `{ "tickets": 2 }`.
- Business Rules:
  - Whole number >= 1 and <= `seatsAvailable`; invalid requests rejected without changing `seatsAvailable`.
  - Past events (`dateTime <= now`) cannot be booked.
  - Booking record stores user, event, tickets, `totalPrice` (`ticketPrice` at booking time * tickets), booking date/time, and `status` (`confirmed` / `cancelled`).

## 4. What Needs to Be Developed
- `Booking` Mongoose model (`user`, `event`, `tickets`, `totalPrice`, `bookedAt`, `status`, `cancelledAt`).
- `bookingService.bookTickets(userId, eventId, tickets)` with atomic conditional seat decrement.
- `bookingController.bookTickets()` and `POST /api/events/:id/book` route.

## 5. Step-by-Step Implementation Plan
1. Write failing Supertest integration tests for successful booking, total price snapshot, seat decrement, invalid ticket counts (0, negative, decimal, exceeding seats), and past events.
2. Create `Booking.js`, `bookingService.js`, `bookingController.js`, and wire routes.
3. Verify all tests pass.

## 6. Files and Components Required
- `backend/src/models/Booking.js`
- `backend/src/services/bookingService.js`
- `backend/src/controllers/bookingController.js`
- `backend/src/routes/eventRoutes.js`
- `backend/src/tests/bookings.test.js`

## 7. Expected Functionality
- Valid booking returns `201 Created` with full booking record and decreases `event.seatsAvailable`.
- Rejected bookings leave `event.seatsAvailable` untouched.

## 8. Testing Requirements
- Integration tests in `backend/src/tests/bookings.test.js` including concurrency/oversell prevention checks.

## 9. Completion Status
In Progress
