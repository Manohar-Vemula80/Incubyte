# Booking Cancellation

## 1. Task Name
Booking Cancellation

## 2. Objective
Implement booking cancellation (`POST /api/bookings/:id/cancel`) enforcing booking ownership, pre-event cutoff, single-cancellation rule, and seat restoration.

## 3. Exact Requirements from the Assessment
- Endpoint: `POST /api/bookings/:id/cancel` (Protected — only the user who made it).
- Business Rule: "Only the user who made a booking can cancel it, and only before the event starts. Cancelling marks the booking as cancelled and returns its tickets to the seats available. A booking cannot be cancelled twice."

## 4. What Needs to Be Developed
- `bookingService.cancelBooking(userId, bookingId)` enforcing ownership, event start time check, atomic `confirmed -> cancelled` transition, and `$inc` seat restoration.
- `bookingController.cancelBooking()` and `POST /api/bookings/:id/cancel` route.

## 5. Step-by-Step Implementation Plan
1. Write failing tests for valid cancellation + seat restoration, double-cancellation rejection, other-user/admin cancellation rejection (`403`), and past/started event cancellation rejection (`400`).
2. Implement `cancelBooking` in `bookingService.js`, controller, and routes.
3. Verify tests pass.

## 6. Files and Components Required
- `backend/src/services/bookingService.js`
- `backend/src/controllers/bookingController.js`
- `backend/src/routes/bookingRoutes.js`
- `backend/src/tests/bookings.test.js`

## 7. Expected Functionality
- Valid cancellation updates status to `cancelled`, returns tickets to `event.seatsAvailable`, and rejects subsequent cancellations.

## 8. Testing Requirements
- Integration tests in `backend/src/tests/bookings.test.js`.

## 9. Completion Status
In Progress
