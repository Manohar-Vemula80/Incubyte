import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import EventsDashboardPage from '../pages/EventsDashboardPage';
import { eventsApi, bookingsApi } from '../api/client';

jest.mock('../api/client', () => ({
  authApi: {
    getMe: jest.fn()
  },
  eventsApi: {
    getAll: jest.fn(),
    search: jest.fn()
  },
  bookingsApi: {
    bookTickets: jest.fn()
  },
  getErrorMessage: (err) => err?.response?.data?.message || err?.message || 'Error'
}));

describe('Events Dashboard & Booking Flow', () => {
  const futureISO = (days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString();
  };

  const pastISO = (days) => {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return d.toISOString();
  };

  const sampleEvents = [
    {
      id: 'e1',
      eventCode: 'CON-01',
      name: 'Indie Rock Festival',
      venue: 'Central Park',
      category: 'concert',
      dateTime: futureISO(5),
      ticketPrice: 80,
      seatsAvailable: 25
    },
    {
      id: 'e2',
      eventCode: 'SOLD-02',
      name: 'Sold Out Gala',
      venue: 'Opera House',
      category: 'theatre',
      dateTime: futureISO(10),
      ticketPrice: 120,
      seatsAvailable: 0
    },
    {
      id: 'e3',
      eventCode: 'PAST-03',
      name: 'Started Marathon',
      venue: 'City Stadium',
      category: 'sports',
      dateTime: pastISO(1),
      ticketPrice: 40,
      seatsAvailable: 15
    }
  ];

  beforeEach(() => {
    localStorage.setItem('user', JSON.stringify({ id: 'u1', name: 'Alice', role: 'user' }));
    localStorage.setItem('token', 'token-123');
    jest.clearAllMocks();
  });

  test('renders upcoming events and disables Book button when sold out or started', async () => {
    eventsApi.getAll.mockResolvedValueOnce({ events: sampleEvents });

    render(
      <MemoryRouter>
        <AuthProvider>
          <EventsDashboardPage />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('Indie Rock Festival')).toBeInTheDocument();
    expect(screen.getByText('Sold Out Gala')).toBeInTheDocument();
    expect(screen.getByText('Started Marathon')).toBeInTheDocument();

    const bookButtons = screen.getAllByRole('button', { name: /book|sold out|started/i });
    expect(bookButtons[0]).toBeEnabled();
    expect(bookButtons[1]).toBeDisabled();
    expect(bookButtons[2]).toBeDisabled();
  });

  test('searches and filters events via search API', async () => {
    const user = userEvent.setup();
    eventsApi.getAll.mockResolvedValueOnce({ events: sampleEvents });
    eventsApi.search.mockResolvedValueOnce({ events: [sampleEvents[0]] });

    render(
      <MemoryRouter>
        <AuthProvider>
          <EventsDashboardPage />
        </AuthProvider>
      </MemoryRouter>
    );

    await screen.findByText('Indie Rock Festival');

    await user.type(screen.getByPlaceholderText(/search by event name/i), 'Indie');
    await user.click(screen.getByRole('button', { name: /apply filters/i }));

    await waitFor(() => {
      expect(eventsApi.search).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'Indie' })
      );
    });
  });

  test('opens booking modal, selects ticket count, and submits booking', async () => {
    const user = userEvent.setup();
    eventsApi.getAll.mockResolvedValueOnce({ events: [sampleEvents[0]] });
    bookingsApi.bookTickets.mockResolvedValueOnce({
      booking: { id: 'b1', tickets: 3, totalPrice: 240, status: 'confirmed' },
      event: { ...sampleEvents[0], seatsAvailable: 22 }
    });

    render(
      <MemoryRouter>
        <AuthProvider>
          <EventsDashboardPage />
        </AuthProvider>
      </MemoryRouter>
    );

    await screen.findByText('Indie Rock Festival');
    await user.click(screen.getByRole('button', { name: /^book tickets$/i }));

    const qtyInput = await screen.findByLabelText(/number of tickets/i);
    await user.clear(qtyInput);
    await user.type(qtyInput, '3');

    expect(screen.getByText(/\$240\.00/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /confirm booking/i }));

    await waitFor(() => {
      expect(bookingsApi.bookTickets).toHaveBeenCalledWith('e1', 3);
    });
    expect(await screen.findByText(/booking confirmed/i)).toBeInTheDocument();
  });
});
