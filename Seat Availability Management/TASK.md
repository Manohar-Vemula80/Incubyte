# Seat Availability Management

## 1. Task Name
Seat Availability Management

## 2. Objective
Implement admin-only seat addition (`POST /api/events/:id/add-seats`) and atomic seat inventory adjustments across bookings and cancellations.

## 3. Exact Requirements from the Assessment
- Endpoint: `POST /api/events/:id/add-seats` (Protected, Admin only). Request body: `{ "seats": 50 }`.
- Seats decrease atomically on booking and return atomically on cancellation.

## 4. What Needs to Be Developed
- `bookingService.addSeats(eventId, seats)` (or `eventService.addSeats`) validating positive integer seat count and updating `seatsAvailable` atomically.
- `POST /api/events/:id/add-seats` route behind `authenticate` and `authorizeAdmin`.

## 5. Step-by-Step Implementation Plan
1. Write failing tests for admin adding seats, invalid seat numbers (0, negative, decimal), and non-admin `403` rejection.
2. Implement `addSeats` service, controller, and route.
3. Verify tests pass.

## 6. Files and Components Required
- `backend/src/services/eventService.js` (or `bookingService.js`)
- `backend/src/controllers/eventController.js`
- `backend/src/routes/eventRoutes.js`
- `backend/src/tests/bookings.test.js`

## 7. Expected Functionality
- Admin adds seats and receives `200 OK` with updated `seatsAvailable`.

## 8. Testing Requirements
- Integration tests in `backend/src/tests/bookings.test.js`.

## 9. Completion Status
In Progress
