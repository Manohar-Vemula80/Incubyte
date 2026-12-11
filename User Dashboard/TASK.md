# User Dashboard

## 1. Task Name
User Dashboard

## 2. Objective
Create the primary Events Dashboard displaying all upcoming events, multi-criteria search/filtering, and interactive ticket booking.

## 3. Exact Requirements from the Assessment
- Display all upcoming events.
- Functionality to search and filter events (name, venue, category, date range, price range).
- "Book" button on each event letting the user choose ticket quantity, disabled if sold out or already started.

## 4. What Needs to Be Developed
- `EventsDashboardPage.jsx` with search & filter bar, responsive event grid, loading/empty/error states, and booking feedback.
- `EventCard.jsx` displaying event metadata, seat badges, and disabled/enabled "Book" button.
- `BookingModal.jsx` allowing ticket count selection with live total price calculation.

## 5. Step-by-Step Implementation Plan
1. Write failing tests in `EventsDashboard.test.jsx` covering listing, filtering, booking modal submission, and disabled "Book" states for sold-out and started events.
2. Implement `EventsDashboardPage`, `EventCard`, and `BookingModal`.
3. Verify all tests pass.

## 6. Files and Components Required
- `frontend/src/pages/EventsDashboardPage.jsx`
- `frontend/src/components/EventCard.jsx`
- `frontend/src/components/BookingModal.jsx`
- `frontend/src/__tests__/EventsDashboard.test.jsx`

## 7. Expected Functionality
- Users search/filter events dynamically and book tickets with immediate seat count updates.

## 8. Testing Requirements
- `EventsDashboard.test.jsx` in Jest + React Testing Library.

## 9. Completion Status
In Progress
