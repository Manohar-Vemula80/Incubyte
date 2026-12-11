import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import AdminDashboardPage from '../pages/AdminDashboardPage';
import { eventsApi } from '../api/client';

jest.mock('../api/client', () => ({
  authApi: { getMe: jest.fn() },
  eventsApi: {
    getAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
    addSeats: jest.fn()
  },
  bookingsApi: {},
  getErrorMessage: (err) => err?.response?.data?.message || err?.message || 'Error'
}));

describe('Admin Dashboard Page', () => {
  const futureISO = (days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString();
  };

  beforeEach(() => {
    localStorage.setItem('user', JSON.stringify({ id: 'a1', name: 'Admin', role: 'admin' }));
    localStorage.setItem('token', 'admin-jwt');
    jest.clearAllMocks();
  });

  test('allows admin to create an event, add seats, and delete an event', async () => {
    const user = userEvent.setup();
    const existingEvent = {
      id: 'e1',
      eventCode: 'TECH-99',
      name: 'Cloud Expo',
      venue: 'Convention Center',
      category: 'conference',
      dateTime: futureISO(12),
      ticketPrice: 99,
      seatsAvailable: 40
    };

    eventsApi.getAll.mockResolvedValue({ events: [existingEvent] });
    eventsApi.create.mockResolvedValueOnce({
      event: {
        id: 'e2',
        eventCode: 'JAZZ-01',
        name: 'Jazz Evening',
        venue: 'Blue Note',
        category: 'concert',
        dateTime: futureISO(15),
        ticketPrice: 60,
        seatsAvailable: 120
      }
    });
    eventsApi.addSeats.mockResolvedValueOnce({
      event: { ...existingEvent, seatsAvailable: 90 }
    });
    eventsApi.remove.mockResolvedValueOnce({ success: true });

    render(
      <MemoryRouter>
        <AuthProvider>
          <AdminDashboardPage />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('Cloud Expo')).toBeInTheDocument();

    // Create a new event
    await user.type(screen.getByLabelText(/event code/i), 'JAZZ-01');
    await user.type(screen.getByLabelText(/event name/i), 'Jazz Evening');
    await user.type(screen.getByLabelText(/venue/i), 'Blue Note');
    await user.selectOptions(screen.getByLabelText(/category/i), 'concert');
    await user.type(screen.getByLabelText(/date & time/i), '2026-12-28T19:00');
    await user.clear(screen.getByLabelText(/ticket price/i));
    await user.type(screen.getByLabelText(/ticket price/i), '60');
    await user.clear(screen.getByLabelText(/seats available/i));
    await user.type(screen.getByLabelText(/seats available/i), '120');

    await user.click(screen.getByRole('button', { name: /create event/i }));

    await waitFor(() => {
      expect(eventsApi.create).toHaveBeenCalled();
    });

    // Add seats to existing event
    const addSeatsInput = screen.getByLabelText(/add seats for TECH-99/i);
    await user.clear(addSeatsInput);
    await user.type(addSeatsInput, '50');
    await user.click(screen.getByRole('button', { name: /add seats/i }));

    await waitFor(() => {
      expect(eventsApi.addSeats).toHaveBeenCalledWith('e1', 50);
    });

    // Delete existing event
    await user.click(screen.getByRole('button', { name: /delete/i }));
    await waitFor(() => {
      expect(eventsApi.remove).toHaveBeenCalledWith('e1');
    });
  });

  test('denies access to non-admin users', () => {
    localStorage.setItem('user', JSON.stringify({ id: 'u1', name: 'Regular', role: 'user' }));

    render(
      <MemoryRouter>
        <AuthProvider>
          <AdminDashboardPage />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/administrator access required/i)).toBeInTheDocument();
  });
});
