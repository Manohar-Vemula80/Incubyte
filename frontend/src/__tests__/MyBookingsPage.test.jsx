import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import MyBookingsPage from '../pages/MyBookingsPage';
import { bookingsApi } from '../api/client';

jest.mock('../api/client', () => ({
  authApi: { getMe: jest.fn() },
  eventsApi: {},
  bookingsApi: {
    getMyBookings: jest.fn(),
    cancelBooking: jest.fn()
  },
  getErrorMessage: (err) => err?.response?.data?.message || err?.message || 'Error'
}));

describe('My Bookings Page', () => {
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

  beforeEach(() => {
    localStorage.setItem('user', JSON.stringify({ id: 'u1', name: 'Alice', role: 'user' }));
    localStorage.setItem('token', 'token-123');
    jest.clearAllMocks();
  });

  test('renders bookings and only allows Cancel on confirmed upcoming bookings', async () => {
    const user = userEvent.setup();
    bookingsApi.getMyBookings.mockResolvedValueOnce({
      bookings: [
        {
          id: 'b1',
          tickets: 2,
          totalPrice: 160,
          bookedAt: new Date().toISOString(),
          status: 'confirmed',
          event: {
            id: 'e1',
            eventCode: 'CON-1',
            name: 'Future Concert',
            venue: 'Main Arena',
            dateTime: futureISO(7)
          }
        },
        {
          id: 'b2',
          tickets: 1,
          totalPrice: 50,
          bookedAt: new Date().toISOString(),
          status: 'cancelled',
          event: {
            id: 'e2',
            eventCode: 'CON-2',
            name: 'Cancelled Show',
            venue: 'Side Hall',
            dateTime: futureISO(10)
          }
        },
        {
          id: 'b3',
          tickets: 1,
          totalPrice: 70,
          bookedAt: new Date().toISOString(),
          status: 'confirmed',
          event: {
            id: 'e3',
            eventCode: 'PAST-3',
            name: 'Already Started Event',
            venue: 'City Hall',
            dateTime: pastISO(2)
          }
        }
      ]
    });

    bookingsApi.cancelBooking.mockResolvedValueOnce({
      booking: { id: 'b1', status: 'cancelled' }
    });

    render(
      <MemoryRouter>
        <AuthProvider>
          <MyBookingsPage />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('Future Concert')).toBeInTheDocument();
    expect(screen.getByText('Cancelled Show')).toBeInTheDocument();
    expect(screen.getByText('Already Started Event')).toBeInTheDocument();

    const cancelButtons = screen.getAllByRole('button', { name: /cancel booking/i });
    expect(cancelButtons).toHaveLength(1);

    await user.click(cancelButtons[0]);

    await waitFor(() => {
      expect(bookingsApi.cancelBooking).toHaveBeenCalledWith('b1');
    });
  });
});
