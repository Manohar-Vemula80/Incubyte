# API Integration

## 1. Task Name
API Integration

## 2. Objective
Integrate the React frontend with all backend REST API endpoints using Axios with automatic JWT Bearer token attachment and normalized error handling.

## 3. Exact Requirements from the Assessment
- Connect SPA to `/api/auth/*`, `/api/events/*`, and `/api/bookings/*` endpoints.

## 4. What Needs to Be Developed
- `frontend/src/api/client.js`: Axios instance configured with `/api` base URL, request interceptor attaching `Authorization: Bearer <token>`, and modular API methods (`authApi`, `eventsApi`, `bookingsApi`).

## 5. Step-by-Step Implementation Plan
1. Create centralized Axios client with token storage/retrieval helpers.
2. Expose typed/structured methods for auth, events CRUD, search, booking, add-seats, my bookings, and cancellation.
3. Verify frontend tests mock/exercise API integration and live browser verification succeeds against Express + MongoDB.

## 6. Files and Components Required
- `frontend/src/api/client.js`
- `frontend/src/context/AuthContext.jsx`

## 7. Expected Functionality
- Authenticated requests carry the stored JWT; error messages from backend `message` field surface clearly in the UI.

## 8. Testing Requirements
- Verified via React Testing Library mocked API suites and live end-to-end verification.

## 9. Completion Status
In Progress
