# EventPass — Event Ticket Booking System

A full-stack **Event Ticket Booking System** built using Test-Driven Development (Red-Green-Refactor) with **Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt, React.js, and Tailwind CSS**.

---

## Table of Contents
- [Overview & Features](#overview--features)
- [Business Rules Enforced](#business-rules-enforced)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Setup & Running Instructions](#local-setup--running-instructions)
- [Running Tests](#running-tests)
- [API Endpoints Reference](#api-endpoints-reference)
- [Screenshots](#screenshots)
- [My AI Usage](#my-ai-usage)

---

## Overview & Features

- **User Authentication & RBAC**: Secure registration and login with `bcrypt` password hashing and `JWT` Bearer authentication (`user` and `admin` roles). Registration supports selecting `user` or `admin` role (defaulting to `user`), while a default Admin account is also idempotently seeded on startup.
- **Upcoming Events Dashboard**: Displays upcoming events chronologically with category badges, event codes, venue, date/time, pricing, and live seat availability.
- **Multi-Criteria Search & Filtering**: Filter upcoming events by name, venue, category (`concert`, `conference`, `sports`, `theatre`, `other`), date range (`startDate`, `endDate`), and price range (`minPrice`, `maxPrice`).
- **Atomic Ticket Booking**: Interactive booking modal with live total price calculation. The "Book Tickets" button automatically disables when an event is sold out or has already started.
- **My Bookings & Cancellation**: Dedicated booking history page showing ticket count, locked booking-time total price, booking timestamp, and status (`confirmed` / `cancelled`) with one-click cancellation for eligible upcoming confirmed bookings.
- **Admin Management Panel**: Admin-only interface to create, edit, and delete events as well as add seats to existing events.

---

## Business Rules Enforced

1. **Unique Event Code**: No two events can share an `eventCode` (case-insensitive normalized uppercase). Creating or updating an event with an existing code is rejected with `409 Conflict`.
2. **Ticket Count Validation**: Ticket quantity must be a whole number `>= 1` and `<= seatsAvailable`. Invalid requests return `400 Bad Request` without modifying `seatsAvailable`.
3. **No Past Event Bookings**: Events whose `dateTime` has already passed cannot be booked (`400 Bad Request`).
4. **Immutable Booking Price Snapshot**: Every booking records the `user`, `event`, `tickets`, `totalPrice` (`ticketPrice` at booking time × `tickets`), `bookedAt`, and `status` (`confirmed` / `cancelled`).
5. **Cancellation Ownership & Cutoff**: Only the user who created the booking can cancel it (`403 Forbidden` for others, including admins), and only before the event starts. Cancelling marks the booking `cancelled`, returns its tickets to `seatsAvailable`, and cannot be performed twice.

---

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `cors`, `dotenv`
- **Frontend**: React.js (Vite), React Router DOM, Axios, Tailwind CSS, Lucide Icons, HTML5, CSS3
- **Testing**: Jest, Supertest (backend against real MongoDB), React Testing Library (frontend)

---

## Project Structure

```text
Event-Ticket-Booking-System/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── tests/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── jest.config.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/client.js
│   │   ├── components/
│   │   ├── context/AuthContext.jsx
│   │   ├── pages/
│   │   ├── __tests__/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── jest.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
├── prompts/                 # Complete, unedited AI session transcript
├── screenshots/             # Application screenshots
├── Final Deliverables/      # Test report & deliverables checklist
├── <Task Folders>/          # TASK.md breakdown for every requirement
└── README.md
```

---

## Local Setup & Running Instructions

### Prerequisites
- **Node.js** (v18+ recommended; verified on v24.13.0)
- **npm**
- **MongoDB** running locally on `127.0.0.1:27017`

### 1. Start MongoDB
Ensure your local MongoDB server is running on port `27017`:
```bash
mongod --dbpath <your-data-directory> --port 27017 --bind_ip 127.0.0.1
```

### 2. Configure & Start the Backend
```bash
cd backend
npm install
```

Create `backend/.env` (you can copy `backend/.env.example`):
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/event_ticket_booking
MONGODB_TEST_URI=mongodb://127.0.0.1:27017/event_ticket_booking_test
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRES_IN=7d
ADMIN_NAME=System Admin
ADMIN_EMAIL=admin@eventbook.com
ADMIN_PASSWORD=Admin@123
```

Seed the default admin (optional — also runs automatically on server startup), optionally seed 6 sample upcoming events, and start the API server:
```bash
npm run seed
npm run seed:events   # optional: populates sample upcoming events
npm start
```
The backend API runs at **`http://localhost:5000`** (`GET /api/health`).

### 3. Start the Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
The React SPA runs at **`http://localhost:5173`** and proxies `/api/*` requests to `http://localhost:5000`.

### Default Admin Credentials (for testing Admin Panel)
- **Email**: `admin@eventbook.com`
- **Password**: `Admin@123`
*(A convenient "Fill Admin" helper button is also available on the Login page.)*

---

## Running Tests

### Backend Tests (Jest + Supertest + Real MongoDB)
Ensure MongoDB is running on `127.0.0.1:27017`, then run:
```bash
cd backend
npm run test:coverage
```
**Latest Verified Result**: `4 test suites passed, 38 tests passed` (86.78% line coverage, 95.45% function coverage).

### Frontend Tests (Jest + React Testing Library)
```bash
cd frontend
npm test
```
**Latest Verified Result**: `4 test suites passed, 10 tests passed`.

Full captured test logs are stored in [`Final Deliverables/test-report.md`](./Final%20Deliverables/test-report.md).

---

## API Endpoints Reference

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user (`role: 'user'`) and return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT |
| `GET` | `/api/auth/me` | Protected | Return current authenticated user profile |
| `POST` | `/api/events` | Admin | Create a new event (enforces unique `eventCode`) |
| `GET` | `/api/events` | Protected | List all upcoming events sorted ascending by date |
| `GET` | `/api/events/search` | Protected | Search by `name`, `venue`, `category`, `startDate`, `endDate`, `minPrice`, `maxPrice` |
| `PUT` | `/api/events/:id` | Admin | Update event details (enforces unique `eventCode`) |
| `DELETE` | `/api/events/:id` | Admin | Delete an event |
| `POST` | `/api/events/:id/book` | Protected | Book `{ tickets }` for an upcoming event |
| `POST` | `/api/events/:id/add-seats` | Admin | Add `{ seats }` to an event's availability |
| `GET` | `/api/bookings/me` | Protected | View logged-in user's booking history |
| `POST` | `/api/bookings/:id/cancel` | Owner | Cancel booking before event start & restore seats |

---

## Screenshots

### 1. User Sign In
![Login Page](./screenshots/01-login.png)

### 2. Admin Management Panel (Create, Edit, Delete Events & Add Seats)
![Admin Dashboard](./screenshots/02-admin-dashboard.png)

### 3. Upcoming Events Dashboard & Search Filters
![Events Dashboard](./screenshots/03-events-dashboard.png)

### 4. Interactive Ticket Booking Modal
![Booking Modal](./screenshots/04-booking-modal.png)

### 5. My Bookings & Cancellation
![My Bookings Page](./screenshots/05-my-bookings.png)

---

## My AI Usage

### AI Tools Used
- **Google Antigravity (Gemini)**: Used as the primary AI coding assistant and pair-programming agent throughout the project lifecycle.

### How AI Was Used
1. **Requirements Decomposition & Architecture Planning**: Analyzed the assessment specification to decompose requirements into modular Express layers (`models`, `services`, `controllers`, `middleware`, `routes`) and React components (`AuthContext`, `EventCard`, `BookingModal`, dashboard/admin pages).
2. **Test-Driven Development (Red-Green-Refactor)**:
   - Drafted Supertest integration tests (`auth.test.js`, `events.test.js`, `bookings.test.js`) and React Testing Library suites (`AuthPages.test.jsx`, `EventsDashboard.test.jsx`, `MyBookingsPage.test.jsx`, `AdminDashboard.test.jsx`) *before* implementing production code.
   - Iteratively verified failing tests (`Red`), implemented minimal clean business logic (`Green`), and refined edge-case guards such as atomic Mongoose `findOneAndUpdate` queries to prevent seat overselling and double-cancellations.
3. **Debugging & Live Verification**:
   - Diagnosed a local MongoDB WiredTiger startup disk-space error (`C:` drive low free space) and relocated the local data directory to `D:\`.
   - Automated headless Chrome end-to-end verification against the live Express + MongoDB + Vite stack and captured screenshots.
4. **Documentation & Transparency**:
   - Structured task documentation (`TASK.md` per deliverable) and exported the complete, unedited AI session transcripts into [`prompts/`](./prompts/).

### Reflection on AI Impact
Using an AI assistant accelerated boilerplate scaffolding (Mongoose schemas, Express error normalization, Tailwind UI layout) and allowed more engineering focus on **domain invariants and concurrency safety**—such as atomic seat decrements, immutable booking-time price snapshots, privilege-escalation prevention on public registration, and strict ownership verification on booking cancellations. Maintaining a Red-Green-Refactor discipline ensured every AI-generated module was immediately validated by deterministic automated tests and live browser verification rather than accepted blindly.
