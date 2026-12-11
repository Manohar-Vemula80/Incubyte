# Booking History

## 1. Task Name
Booking History

## 2. Objective
Allow authenticated users to view their complete personal booking history (`GET /api/bookings/me`) populated with event details.

## 3. Exact Requirements from the Assessment
- Endpoint: `GET /api/bookings/me` (Protected — View the logged-in user's bookings).
- Each booking includes user, event, tickets, totalPrice, booking date/time, and status.

## 4. What Needs to Be Developed
- `bookingService.getUserBookings(userId)` querying bookings for `userId`, populating `event`, sorted newest first.
- `bookingController.getMyBookings()` and `bookingRoutes.js` mounted at `/api/bookings`.

## 5. Step-by-Step Implementation Plan
1. Write failing tests verifying users only see their own bookings (never other users' bookings) and unauthenticated requests return `401`.
2. Implement `getUserBookings`, controller, and `/api/bookings/me` route.
3. Verify tests pass.

## 6. Files and Components Required
- `backend/src/services/bookingService.js`
- `backend/src/controllers/bookingController.js`
- `backend/src/routes/bookingRoutes.js`
- `backend/src/tests/bookings.test.js`

## 7. Expected Functionality
- Returns `{ success: true, bookings: [...] }` sorted by `bookedAt` descending.

## 8. Testing Requirements
- Integration tests in `backend/src/tests/bookings.test.js`.

## 9. Completion Status
In Progress
