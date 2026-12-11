# My Bookings UI

## 1. Task Name
My Bookings UI

## 2. Objective
Create the "My Bookings" page displaying the logged-in user's booking history with status badges and cancellation controls for eligible bookings.

## 3. Exact Requirements from the Assessment
- "A 'My Bookings' page listing the logged-in user's bookings, with a 'Cancel' button on bookings that can still be cancelled."

## 4. What Needs to Be Developed
- `MyBookingsPage.jsx` listing all user bookings with event info, ticket quantity, total price, booking timestamp, status badge (`confirmed` / `cancelled`), and a conditional "Cancel" button.

## 5. Step-by-Step Implementation Plan
1. Write failing tests in `MyBookingsPage.test.jsx` verifying booking rendering, Cancel button eligibility (only confirmed future events), and cancellation state updates.
2. Implement `MyBookingsPage.jsx`.
3. Verify tests pass.

## 6. Files and Components Required
- `frontend/src/pages/MyBookingsPage.jsx`
- `frontend/src/__tests__/MyBookingsPage.test.jsx`

## 7. Expected Functionality
- Clicking "Cancel" calls `/api/bookings/:id/cancel`, updates booking status to `cancelled`, and removes/disables the Cancel action.

## 8. Testing Requirements
- `MyBookingsPage.test.jsx` in Jest + React Testing Library.

## 9. Completion Status
In Progress
