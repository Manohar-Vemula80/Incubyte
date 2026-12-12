import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import { authApi } from '../api/client';

jest.mock('../api/client', () => ({
  authApi: {
    login: jest.fn(),
    register: jest.fn(),
    getMe: jest.fn()
  },
  eventsApi: {},
  bookingsApi: {},
  getErrorMessage: (err) => err?.response?.data?.message || err?.message || 'Error'
}));

describe('Authentication Pages (Login & Register)', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  test('renders login form, submits credentials, and stores user session', async () => {
    const user = userEvent.setup();
    authApi.login.mockResolvedValueOnce({
      token: 'jwt-token-123',
      user: { id: 'u1', name: 'Alice', email: 'alice@example.com', role: 'user' }
    });

    render(
      <MemoryRouter>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText(/email/i), 'alice@example.com');
    await user.type(screen.getByLabelText(/password/i), 'Password123!');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(authApi.login).toHaveBeenCalledWith({
        email: 'alice@example.com',
        password: 'Password123!'
      });
    });
    expect(localStorage.getItem('token')).toBe('jwt-token-123');
  });

  test('displays error message when login fails', async () => {
    const user = userEvent.setup();
    authApi.login.mockRejectedValueOnce({
      response: { data: { message: 'Invalid email or password.' } }
    });

    render(
      <MemoryRouter>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText(/email/i), 'wrong@example.com');
    await user.type(screen.getByLabelText(/password/i), 'wrongpass');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByText(/invalid email or password/i)).toBeInTheDocument();
  });

  test('renders register form and submits new user registration', async () => {
    const user = userEvent.setup();
    authApi.register.mockResolvedValueOnce({
      token: 'new-jwt-token',
      user: { id: 'u2', name: 'Bob Builder', email: 'bob@example.com', role: 'user' }
    });

    render(
      <MemoryRouter>
        <AuthProvider>
          <RegisterPage />
        </AuthProvider>
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText(/full name/i), 'Bob Builder');
    await user.type(screen.getByLabelText(/email/i), 'bob@example.com');
    await user.type(screen.getByLabelText(/password/i), 'Password123!');
    await user.click(screen.getByRole('button', { name: /create account/i }));

    await waitFor(() => {
      expect(authApi.register).toHaveBeenCalledWith({
        name: 'Bob Builder',
        email: 'bob@example.com',
        password: 'Password123!',
        role: 'user'
      });
    });
  });

  test('allows selecting admin role during registration', async () => {
    const user = userEvent.setup();
    authApi.register.mockResolvedValueOnce({
      token: 'admin-jwt-token',
      user: { id: 'a2', name: 'Event Admin', email: 'org@example.com', role: 'admin' }
    });

    render(
      <MemoryRouter>
        <AuthProvider>
          <RegisterPage />
        </AuthProvider>
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText(/full name/i), 'Event Admin');
    await user.type(screen.getByLabelText(/email/i), 'org@example.com');
    await user.type(screen.getByLabelText(/password/i), 'Password123!');
    await user.click(screen.getByRole('radio', { name: /admin/i }));
    await user.click(screen.getByRole('button', { name: /create account/i }));

    await waitFor(() => {
      expect(authApi.register).toHaveBeenCalledWith({
        name: 'Event Admin',
        email: 'org@example.com',
        password: 'Password123!',
        role: 'admin'
      });
    });
  });
});
