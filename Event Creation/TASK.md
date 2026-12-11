# Event Creation

## 1. Task Name
Event Creation

## 2. Objective
Implement admin-only event creation (`POST /api/events`) enforcing schema validation and the unique event code business rule.

## 3. Exact Requirements from the Assessment
- Endpoint: `POST /api/events` (Protected, Admin only).
- Fields: unique ID, `eventCode`, `name`, `venue`, `category` (e.g., concert, conference, sports, theatre), `dateTime`, `ticketPrice`, `seatsAvailable`.
- Business Rule: "Unique event code: No two events may share an event code. Adding or updating an event with a code that already exists must be rejected with a clear error."

## 4. What Needs to Be Developed
- `Event` Mongoose schema with unique uppercase `eventCode` index and numeric validations.
- `eventService.createEvent()` normalizing `eventCode` and rejecting duplicates with `409 Conflict`.
- `eventController.createEvent()` and protected admin route `POST /api/events`.

## 5. Step-by-Step Implementation Plan
1. Write failing Supertest integration tests for event creation, validation, RBAC, and duplicate `eventCode` rejection.
2. Create `Event.js`, `eventService.js`, `eventController.js`, and `eventRoutes.js`.
3. Mount `/api/events` in `app.js` and verify tests pass.

## 6. Files and Components Required
- `backend/src/models/Event.js`
- `backend/src/services/eventService.js`
- `backend/src/controllers/eventController.js`
- `backend/src/routes/eventRoutes.js`
- `backend/src/tests/events.test.js`

## 7. Expected Functionality
- Admin creates an event and receives `201 Created` with the saved event.
- Duplicate `eventCode` returns `409 Conflict`; regular user receives `403 Forbidden`.

## 8. Testing Requirements
- Integration tests in `backend/src/tests/events.test.js`.

## 9. Completion Status
In Progress
