# Event Search & Filtering

## 1. Task Name
Event Search & Filtering

## 2. Objective
Implement flexible event search and filtering (`GET /api/events/search`) across name, venue, category, date range, and price range.

## 3. Exact Requirements from the Assessment
- Endpoint: `GET /api/events/search` (Protected — Search for events by name, venue, category, date range, or price range).

## 4. What Needs to Be Developed
- `eventService.searchEvents(filters)` building safe MongoDB queries for `name`, `venue`, `category`, `startDate`, `endDate`, `minPrice`, and `maxPrice`.
- `eventController.searchEvents()` and `GET /api/events/search` route (registered before `/:id` routes).

## 5. Step-by-Step Implementation Plan
1. Write failing tests for searching by name, venue, category, date range, price range, and combined filters.
2. Implement regex escaping and range query builders in `eventService.searchEvents()`.
3. Verify all search tests pass.

## 6. Files and Components Required
- `backend/src/services/eventService.js`
- `backend/src/controllers/eventController.js`
- `backend/src/routes/eventRoutes.js`
- `backend/src/tests/events.test.js`

## 7. Expected Functionality
- Matching upcoming events returned sorted by `dateTime`; invalid numeric/date query params return `400 Bad Request`.

## 8. Testing Requirements
- Integration tests in `backend/src/tests/events.test.js`.

## 9. Completion Status
In Progress
