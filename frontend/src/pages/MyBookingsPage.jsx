import { useEffect, useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  MapPin,
  Ticket,
  AlertCircle,
  CheckCircle2,
  BookmarkCheck,
  Clock,
  DollarSign,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { bookingsApi, getErrorMessage } from '../api/client';

const BOOKING_FILTERS = [
  { label: 'All Bookings', value: 'all' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Cancelled', value: 'cancelled' }
];

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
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

  const stats = useMemo(() => {
    const confirmedList = bookings.filter((b) => b.status === 'confirmed');
    const totalSpent = confirmedList.reduce((sum, b) => sum + (Number(b.totalPrice) || 0), 0);
    return {
      total: bookings.length,
      confirmed: confirmedList.length,
      totalSpent
    };
  }, [bookings]);

  const visibleBookings = useMemo(() => {
    if (statusFilter === 'all') return bookings;
    return bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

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
      <section className="relative overflow-hidden rounded-3xl border border-purple-400/30 bg-gradient-to-br from-[#1b093a] via-[#2e1065] to-[#1e1b4b] bg-[length:200%_200%] px-6 py-8 text-white shadow-2xl shadow-purple-950/60 animate-gradient-shift animate-fade-in-up sm:px-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 bg-[length:200%_200%] animate-gradient-shift" />
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-fuchsia-500/25 blur-3xl animate-float-slow" />
        <div
          className="pointer-events-none absolute -bottom-14 right-24 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl animate-float-reverse"
          style={{ animationDelay: '1.5s' }}
        />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-purple-500 via-fuchsia-500 to-cyan-400 text-white shadow-lg shadow-purple-500/35 animate-glow-pulse">
              <BookmarkCheck className="h-6 w-6" />
            </span>
            <div>
              <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-purple-300/25 bg-white/10 px-3 py-0.5 text-[11px] font-semibold text-purple-100 backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-cyan-300" />
                <span>Digital Ticket Wallet</span>
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">My Bookings</h1>
              <p className="mt-1 text-sm text-purple-200/85">
                Review your confirmed and cancelled ticket reservations.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <div className="rounded-2xl border border-purple-400/25 bg-slate-950/45 px-4 py-2 text-center backdrop-blur-md">
              <p className="text-[11px] font-medium uppercase tracking-wider text-purple-200/80">
                Total
              </p>
              <p className="text-lg font-extrabold text-white">{stats.total}</p>
            </div>
            <div className="rounded-2xl border border-purple-400/25 bg-slate-950/45 px-4 py-2 text-center backdrop-blur-md">
              <p className="text-[11px] font-medium uppercase tracking-wider text-purple-200/80">
                Confirmed
              </p>
              <p className="text-lg font-extrabold text-emerald-300">{stats.confirmed}</p>
            </div>
            <div className="rounded-2xl border border-purple-400/25 bg-slate-950/45 px-4 py-2 text-center backdrop-blur-md">
              <p className="text-[11px] font-medium uppercase tracking-wider text-purple-200/80">
                Active Spend
              </p>
              <p className="inline-flex items-center gap-0.5 text-lg font-extrabold text-cyan-300">
                <DollarSign className="h-4 w-4" />
                {stats.totalSpent.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div
        style={{ animationDelay: '70ms' }}
        className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple-400/30 bg-[#170933]/85 px-4 py-3 shadow-lg shadow-purple-950/40 backdrop-blur-xl animate-fade-in-up"
      >
        <div className="flex flex-wrap gap-1.5">
          {BOOKING_FILTERS.map((tab) => {
            const active = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                  active
                    ? 'bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 text-white shadow-sm shadow-purple-500/30'
                    : 'border border-purple-400/25 bg-slate-950/45 text-purple-200 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <Link
          to="/"
          className="group inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
        >
          <span>Explore More Events</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>

      {statusMessage && (
        <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-emerald-400/40 bg-emerald-950/60 px-4 py-3.5 text-sm font-medium text-emerald-200 shadow-sm animate-pop-bounce">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          <span>{statusMessage}</span>
        </div>
      )}

      {error && (
        <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-rose-400/40 bg-rose-950/60 px-4 py-3.5 text-sm text-rose-200 shadow-sm animate-pop-bounce">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="mt-6 space-y-4">
          {[1, 2].map((n) => (
            <div key={n} className="skeleton-shimmer h-36 rounded-3xl border border-purple-400/20" />
          ))}
        </div>
      ) : visibleBookings.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-purple-400/30 bg-[#170933]/75 p-12 text-center shadow-sm backdrop-blur-md animate-fade-in-up">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/20 text-cyan-300 animate-float-slow">
            <Ticket className="h-7 w-7" />
          </div>
          <p className="mt-4 text-base font-bold text-white">
            {bookings.length === 0 ? 'No bookings yet' : 'No bookings match this filter'}
          </p>
          <p className="mt-1 text-sm text-purple-200/75">
            {bookings.length === 0
              ? 'Browse upcoming events to reserve your first tickets.'
              : 'Try switching the status tab above to view your other reservations.'}
          </p>
          {bookings.length === 0 && (
            <Link
              to="/"
              className="btn-shine mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-500/30 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Browse Events</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {visibleBookings.map((booking, index) => {
            const id = booking.id || booking._id;
            const cancellable = canCancelBooking(booking);
            const isCancelled = booking.status === 'cancelled';
            const isPastConfirmed = !isCancelled && !cancellable;

            return (
              <article
                key={id}
                style={{ animationDelay: `${Math.min(index, 8) * 65}ms` }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-purple-400/25 bg-[#170933]/85 text-white shadow-xl shadow-purple-950/50 backdrop-blur-xl animate-fade-in-up transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-purple-500/20 sm:flex-row sm:items-stretch"
              >
                <div
                  className={`pointer-events-none absolute inset-y-0 left-0 w-1.5 ${
                    isCancelled
                      ? 'bg-gradient-to-b from-rose-400 to-rose-600'
                      : isPastConfirmed
                      ? 'bg-gradient-to-b from-purple-400 to-indigo-500'
                      : 'bg-gradient-to-b from-emerald-400 to-cyan-400'
                  }`}
                />

                <div className="flex-1 space-y-2.5 p-5 pl-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-bold uppercase tracking-wide ${
                        isCancelled
                          ? 'border-rose-400/35 bg-rose-500/20 text-rose-200'
                          : 'border-emerald-400/35 bg-emerald-500/20 text-emerald-200'
                      }`}
                    >
                      {!isCancelled && cancellable && (
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                      )}
                      {booking.status}
                    </span>

                    {booking.event?.eventCode && (
                      <span className="rounded-lg border border-purple-400/25 bg-slate-950/45 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-200">
                        {booking.event.eventCode}
                      </span>
                    )}

                    {isPastConfirmed && (
                      <span className="rounded-full border border-purple-400/25 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-purple-200">
                        Completed / Started
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-bold tracking-tight text-white transition-colors group-hover:text-cyan-200">
                    {booking.event?.name || 'Event no longer available'}
                  </h2>

                  {booking.event && (
                    <div className="flex flex-wrap gap-4 text-sm text-purple-200/85">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-cyan-300" />
                        {booking.event.venue}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4 text-pink-300" />
                        {new Date(booking.event.dateTime).toLocaleString()}
                      </span>
                    </div>
                  )}

                  <p className="inline-flex items-center gap-1.5 text-xs text-purple-300/75">
                    <Clock className="h-3.5 w-3.5 text-purple-300/75" />
                    Booked on {new Date(booking.bookedAt).toLocaleString()}
                  </p>
                </div>

                <div className="relative flex items-center justify-between gap-5 border-t border-dashed border-purple-400/25 bg-slate-950/45 px-6 py-4 sm:min-w-[230px] sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-t-0">
                  <span className="pointer-events-none hidden sm:block absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-purple-400/25 bg-[#14072b]" />
                  <span className="pointer-events-none hidden sm:block absolute -bottom-2.5 -left-2.5 h-5 w-5 rounded-full border border-purple-400/25 bg-[#14072b]" />

                  <div className="text-left sm:text-right">
                    <p className="text-xs font-semibold uppercase tracking-wider text-purple-300/75">
                      {booking.tickets} ticket(s)
                    </p>
                    <p className="text-2xl font-extrabold tracking-tight text-white">
                      ${Number(booking.totalPrice).toFixed(2)}
                    </p>
                  </div>

                  {cancellable && (
                    <button
                      type="button"
                      disabled={cancellingId === id}
                      onClick={() => handleCancel(id)}
                      className="rounded-xl border border-rose-400/40 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-200 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-600 hover:text-white hover:shadow-md hover:shadow-rose-500/30 active:scale-95 disabled:opacity-50"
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
