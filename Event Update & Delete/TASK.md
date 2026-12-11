# Event Update & Delete

## 1. Task Name
Event Update & Delete

## 2. Objective
Implement admin-only event update (`PUT /api/events/:id`) and deletion (`DELETE /api/events/:id`) endpoints enforcing unique event code validation and proper error handling.

## 3. Exact Requirements from the Assessment
- `PUT /api/events/:id`: Update an event's details (Admin only).
- `DELETE /api/events/:id`: Delete an event (Admin only).
- Business Rule: Updating an event with an `eventCode` that already belongs to another event must be rejected with a clear error.

## 4. What Needs to Be Developed
- `eventService.updateEvent(id, payload)` checking existence, validating updates, and rejecting conflicting `eventCode`.
- `eventService.deleteEvent(id)` removing the event and handling missing IDs cleanly.
- `eventController.updateEvent()` and `eventController.deleteEvent()` behind `authenticate` and `authorizeAdmin`.

## 5. Step-by-Step Implementation Plan
1. Write failing tests for update success, duplicate `eventCode` conflict on update, self-update with unchanged `eventCode`, delete success, 404 handling, and non-admin `403` rejection.
2. Implement `updateEvent` and `deleteEvent` in service, controller, and routes.
3. Verify all tests pass.

## 6. Files and Components Required
- `backend/src/services/eventService.js`
- `backend/src/controllers/eventController.js`
- `backend/src/routes/eventRoutes.js`
- `backend/src/tests/events.test.js`

## 7. Expected Functionality
- Admin can update or delete any existing event; non-admins are blocked with `403`.

## 8. Testing Requirements
- Integration tests in `backend/src/tests/events.test.js`.

## 9. Completion Status
In Progress
