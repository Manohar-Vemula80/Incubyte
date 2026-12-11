# Admin Dashboard

## 1. Task Name
Admin Dashboard

## 2. Objective
Build an Admin Panel allowing administrators to create, update, delete events, and add seats to existing events.

## 3. Exact Requirements from the Assessment
- "(For Admin Users) Forms/UI to add, update, and delete events, and to add seats."

## 4. What Needs to Be Developed
- `AdminDashboardPage.jsx` accessible only to `role === 'admin'` users.
- Event creation & editing form (`eventCode`, `name`, `venue`, `category`, `dateTime`, `ticketPrice`, `seatsAvailable`).
- Event management list with inline/modal "Add Seats", "Edit", and "Delete" controls.

## 5. Step-by-Step Implementation Plan
1. Write failing tests in `AdminDashboard.test.jsx` verifying event creation, update, add seats, and delete flows plus non-admin restriction.
2. Implement `AdminDashboardPage.jsx`.
3. Verify tests pass.

## 6. Files and Components Required
- `frontend/src/pages/AdminDashboardPage.jsx`
- `frontend/src/__tests__/AdminDashboard.test.jsx`

## 7. Expected Functionality
- Admins manage the entire event catalog and seat inventory through an intuitive UI.

## 8. Testing Requirements
- `AdminDashboard.test.jsx` in Jest + React Testing Library.

## 9. Completion Status
In Progress
