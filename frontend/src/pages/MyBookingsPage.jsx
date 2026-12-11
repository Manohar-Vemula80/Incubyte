import { useEffect, useState, useCallback } from 'react';
import { CalendarDays, MapPin, Ticket, AlertCircle, CheckCircle2 } from 'lucide-react';
import { bookingsApi, getErrorMessage } from '../api/client';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await bookingsApi.getMyBookings();
      setBookings(data.bookings || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load your bookings.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const canCancelBooking = (booking) => {
    if (booking.status !== 'confirmed') return false;
    if (!booking.event?.dateTime) return false;
    return new Date(booking.event.dateTime) > new Date();
  };

  const handleCancel = async (bookingId) => {
    setCancellingId(bookingId);
    setError('');
    setStatusMessage('');
    try {
      await bookingsApi.cancelBooking(bookingId);
      setBookings((prev) =>
        prev.map((b) => ((b.id || b._id) === bookingId ? { ...b, status: 'cancelled' } : b))
      );
      setStatusMessage('Booking cancelled and seats returned to event availability.');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to cancel booking.'));
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900">My Bookings</h1>
        <p className="text-sm text-slate-500">
          Review your confirmed and cancelled ticket reservations.
        </p>
      </div>

      {statusMessage && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          <span>{statusMessage}</span>
        </div>
      )}

      {error && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="mt-6 space-y-4">
          {[1, 2].map((n) => (
            <div key={n} className="h-32 animate-pulse rounded-2xl bg-slate-200/70" />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Ticket className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 text-base font-semibold text-slate-800">No bookings yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Browse upcoming events to reserve your first tickets.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {bookings.map((booking) => {
            const id = booking.id || booking._id;
            const cancellable = canCancelBooking(booking);
            const isCancelled = booking.status === 'cancelled';

            return (
              <article
                key={id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${
                        isCancelled
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {booking.status}
                    </span>
                    {booking.event?.eventCode && (
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600">
                        {booking.event.eventCode}
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-bold text-slate-900">
                    {booking.event?.name || 'Event no longer available'}
                  </h2>

                  {booking.event && (
                    <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        {booking.event.venue}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4 text-slate-400" />
                        {new Date(booking.event.dateTime).toLocaleString()}
                      </span>
                    </div>
                  )}

                  <p className="text-xs text-slate-500">
                    Booked on {new Date(booking.bookedAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-6 border-t border-slate-100 pt-3 sm:border-t-0 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <p className="text-xs text-slate-500">{booking.tickets} ticket(s)</p>
                    <p className="text-xl font-bold text-slate-900">
                      ${Number(booking.totalPrice).toFixed(2)}
                    </p>
                  </div>

                  {cancellable && (
                    <button
                      type="button"
                      disabled={cancellingId === id}
                      onClick={() => handleCancel(id)}
                      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
                    >
                      {cancellingId === id ? 'Cancelling...' : 'Cancel Booking'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
