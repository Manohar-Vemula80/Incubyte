# Event Listing

## 1. Task Name
Event Listing

## 2. Objective
Implement protected retrieval of all upcoming events (`GET /api/events`) sorted chronologically.

## 3. Exact Requirements from the Assessment
- Endpoint: `GET /api/events` (Protected — View a list of all upcoming events).

## 4. What Needs to Be Developed
- `eventService.listUpcomingEvents()` querying `dateTime > now` sorted ascending by `dateTime` (with optional `includePast=true` support for admin management views).
- `eventController.getEvents()` and `GET /api/events` route.

## 5. Step-by-Step Implementation Plan
1. Write failing tests verifying unauthenticated users get `401`, upcoming events are returned in ascending date order, and past events are excluded.
2. Implement `listUpcomingEvents()` and `getEvents()`.
3. Verify tests pass.

## 6. Files and Components Required
- `backend/src/services/eventService.js`
- `backend/src/controllers/eventController.js`
- `backend/src/routes/eventRoutes.js`
- `backend/src/tests/events.test.js`

## 7. Expected Functionality
- Authenticated users receive `{ success: true, events: [...] }` containing only upcoming events.

## 8. Testing Requirements
- Integration tests in `backend/src/tests/events.test.js`.

## 9. Completion Status
In Progress
