# Frontend Development

## 1. Task Name
Frontend Development

## 2. Objective
Build a responsive, visually appealing Single-Page Application (SPA) using React.js, HTML5, CSS3, and Tailwind CSS that connects cleanly to the backend REST API.

## 3. Exact Requirements from the Assessment
- Use HTML5, CSS3, Tailwind CSS, and React.
- Provide user registration/login, upcoming events dashboard, search & filter, ticket booking with disabled state when sold out or started, My Bookings with cancellation, and Admin event/seat management.

## 4. What Needs to Be Developed
- React Router v6 SPA shell with protected and admin-only route guards.
- Responsive Tailwind CSS design system (`Navbar`, `EventCard`, `BookingModal`, forms, status badges, feedback alerts).
- AuthContext for JWT session persistence and role awareness.

## 5. Step-by-Step Implementation Plan
1. Write failing React Testing Library component/page tests.
2. Implement API client, AuthContext, layout components, and all pages.
3. Verify all tests pass and `vite build` succeeds without warnings or errors.

## 6. Files and Components Required
- `frontend/src/App.jsx`, `frontend/src/main.jsx`, `frontend/src/index.css`
- `frontend/src/context/AuthContext.jsx`
- `frontend/src/components/Navbar.jsx`, `frontend/src/components/EventCard.jsx`, `frontend/src/components/BookingModal.jsx`
- `frontend/src/pages/*`

## 7. Expected Functionality
- Seamless SPA navigation across Events, My Bookings, Admin Panel, Login, and Register views.

## 8. Testing Requirements
- Jest + React Testing Library test suites in `frontend/src/__tests__/`.

## 9. Completion Status
In Progress
