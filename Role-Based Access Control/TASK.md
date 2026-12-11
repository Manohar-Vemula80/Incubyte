# Role-Based Access Control

## 1. Task Name
Role-Based Access Control

## 2. Objective
Enforce role-based permissions (`user` vs `admin`) across backend endpoints and seed a default administrator account cleanly.

## 3. Exact Requirements from the Assessment
- Admin-only endpoints: `POST /api/events`, `PUT /api/events/:id`, `DELETE /api/events/:id`, `POST /api/events/:id/add-seats`.
- User-only / ownership enforcement: `POST /api/bookings/:id/cancel` ("only the user who made it").
- Prevent privilege escalation during public self-registration.

## 4. What Needs to Be Developed
- `authorizeAdmin` Express middleware rejecting non-admin users with `403 Forbidden`.
- `ensureAdminSeeded()` idempotent helper creating the configured Admin account in MongoDB.

## 5. Step-by-Step Implementation Plan
1. Write failing tests verifying public registration cannot elevate to `admin`, regular users receive `403` on admin routes, and seeded admin logs in with `admin` role.
2. Implement `authorizeAdmin` in `authMiddleware.js` and `ensureAdminSeeded()` in `seedAdmin.js`.
3. Verify tests pass.

## 6. Files and Components Required
- `backend/src/middleware/authMiddleware.js`
- `backend/src/utils/seedAdmin.js`
- `backend/src/tests/auth.test.js`

## 7. Expected Functionality
- Non-admin requests to admin endpoints fail with `403 Forbidden`.
- Seeded admin authenticates and passes `authorizeAdmin`.

## 8. Testing Requirements
- RBAC and admin seed tests in `backend/src/tests/auth.test.js`.

## 9. Completion Status
In Progress
