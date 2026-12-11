# Project Setup

## 1. Task Name
Project Setup

## 2. Objective
Initialize a clean, modular, full-stack repository structure (`Event-Ticket-Booking-System`) with separate `backend/` and `frontend/` applications, a fresh Git repository on `main`, environment templates, `.gitignore`, and task documentation folders.

## 3. Exact Requirements from the Assessment
- Start a fresh Git repository for the kata (first commit dated after receiving the assessment).
- Use Node.js + Express.js + MongoDB + Mongoose for backend; React.js + HTML5 + CSS3 + Tailwind CSS for frontend.
- Configure Jest + Supertest for backend testing and React Testing Library + Jest for frontend testing.
- Include `prompts/` folder at the repository root for original AI conversation history and `README.md` at the root.

## 4. What Needs to Be Developed
- Root `.gitignore` excluding `node_modules`, `.env`, build artifacts, coverage, and `.bundle` files.
- `backend/` Node.js/Express workspace with `package.json`, `jest.config.js`, `.env.example`, and structured `src/` (`config/`, `models/`, `services/`, `controllers/`, `middleware/`, `routes/`, `utils/`, `tests/`).
- `frontend/` React + Tailwind CSS workspace with `package.json`, Tailwind configuration, Jest + React Testing Library configuration, and `src/` (`api/`, `context/`, `components/`, `pages/`, `__tests__/`).
- Initial Git commit establishing the fresh repository.

## 5. Step-by-Step Implementation Plan
1. Create `Event-Ticket-Booking-System` directory and initialize a fresh Git repository (`git init -b main`).
2. Create `.gitignore`, `backend/`, `frontend/`, `prompts/`, `screenshots/`, and task documentation folders.
3. Initialize `backend/package.json` and install Express, Mongoose, JWT, bcrypt, cors, dotenv, Jest, and Supertest.
4. Initialize `frontend/package.json` with React, Tailwind CSS, React Router, Axios, Jest, and React Testing Library.
5. Verify both packages resolve dependencies cleanly and commit initial setup.

## 6. Files and Components Required
- `.gitignore`
- `backend/package.json`, `backend/.env.example`, `backend/jest.config.js`
- `frontend/package.json`, `frontend/tailwind.config.js`, `frontend/postcss.config.js`

## 7. Expected Functionality
- Clean workspace separation between backend REST API and frontend SPA.
- `npm test` runnable in both `backend/` and `frontend/`.

## 8. Testing Requirements
- Verify `npm test` executes Jest in `backend/` and `frontend/` without configuration errors.

## 9. Completion Status
Completed
