import { useEffect, useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Sparkles,
  PlusCircle,
  Ticket,
  CalendarDays,
  Layers
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { eventsApi, bookingsApi, getErrorMessage } from '../api/client';
import EventCard from '../components/EventCard';
import BookingModal from '../components/BookingModal';
import FloatingEventPass from '../components/FloatingEventPass';

const INITIAL_FILTERS = {
  name: '',
  venue: '',
  category: '',
  startDate: '',
  endDate: '',
  minPrice: '',
  maxPrice: ''
};

const QUICK_CATEGORIES = [
  { label: 'All Events', value: '' },
  { label: 'Concert', value: 'concert' },
  { label: 'Conference', value: 'conference' },
  { label: 'Sports', value: 'sports' },
  { label: 'Theatre', value: 'theatre' },
  { label: 'Other', value: 'other' }
];

export default function EventsDashboardPage() {
  const { isAdmin } = useAuth();
  const [events, setEvents] = useState([]);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');

  const totalSeats = useMemo(
    () => events.reduce((sum, ev) => sum + (Number(ev.seatsAvailable) || 0), 0),
    [events]
  );

  const loadUpcomingEvents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await eventsApi.getAll();
      setEvents(data.events || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load events.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUpcomingEvents();
  }, [loadUpcomingEvents]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const runSearch = async (nextFilters) => {
    setLoading(true);
    setError('');
    setSuccessMsg('');
    try {
      const hasAnyFilter = Object.values(nextFilters).some((v) => String(v).trim() !== '');
      const data = hasAnyFilter ? await eventsApi.search(nextFilters) : await eventsApi.getAll();
      setEvents(data.events || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to filter events.'));
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    await runSearch(filters);
  };

  const handleQuickCategory = async (categoryValue) => {
    const nextFilters = { ...filters, category: categoryValue };
    setFilters(nextFilters);
    await runSearch(nextFilters);
  };

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
    setSuccessMsg('');
    loadUpcomingEvents();
  };

  const handleConfirmBooking = async (eventId, tickets) => {
    setBookingSubmitting(true);
    setBookingError('');
    try {
      const data = await bookingsApi.bookTickets(eventId, tickets);
      const updatedEvent = data.event;
      setEvents((prev) =>
        prev.map((ev) => ((ev.id || ev._id) === eventId ? updatedEvent : ev))
      );
      setSuccessMsg(
        `Booking confirmed! Reserved ${data.booking.tickets} ticket(s) for $${Number(
          data.booking.totalPrice
        ).toFixed(2)}.`
      );
      setSelectedEvent(null);
    } catch (err) {
      setBookingError(getErrorMessage(err, 'Could not complete booking.'));
    } finally {
      setBookingSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-700 to-violet-600 bg-[length:200%_200%] px-6 py-8 text-white shadow-xl animate-gradient-shift animate-fade-in-up sm:px-10 sm:py-10">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-60 w-60 rounded-full bg-fuchsia-400/25 blur-3xl animate-float-slow" />
        <div
          className="pointer-events-none absolute -bottom-16 right-32 h-52 w-52 rounded-full bg-sky-300/20 blur-3xl animate-float-reverse"
          style={{ animationDelay: '1.5s' }}
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
          <div className="hidden shrink-0 lg:block">
            <FloatingEventPass variant="hero" />
          </div>

          <div className="flex-1">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-indigo-50 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>Instant Seat Confirmation · Live Availability</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Upcoming Events</h1>
              {isAdmin && (
                <Link
                  to="/admin"
                  className="btn-shine inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white px-5 py-2.5 text-sm font-bold text-indigo-700 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-50 hover:shadow-xl active:scale-95"
                >
                  <PlusCircle className="h-4 w-4" />
                  <span>Add / Manage Events</span>
                </Link>
              )}
            </div>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-indigo-100 sm:text-base">
              Discover live concerts, conferences, sports fixtures, and theatre shows. Filter by
              venue, category, dates, or budget and reserve your seats instantly.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold backdrop-blur-md">
                <CalendarDays className="h-4 w-4 text-amber-300" />
                <span>{events.length} Upcoming Events</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold backdrop-blur-md">
                <Ticket className="h-4 w-4 text-emerald-300" />
                <span>{totalSeats} Open Seats</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold backdrop-blur-md">
                <Layers className="h-4 w-4 text-sky-300" />
                <span>5 Categories</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        style={{ animationDelay: '90ms' }}
        className="mt-6 rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-md animate-fade-in-up transition-shadow duration-300 hover:shadow-md"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
            <span>Search &amp; Filter Events</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {QUICK_CATEGORIES.map((cat) => {
              const active = filters.category === cat.value;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => handleQuickCategory(cat.value)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                    active
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-500/25'
                      : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSearch} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              aria-label="Search by event name"
              placeholder="Search by event name..."
              value={filters.name}
              onChange={(e) => handleFilterChange('name', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <input
            type="text"
            aria-label="Filter by venue"
            placeholder="Venue..."
            value={filters.venue}
            onChange={(e) => handleFilterChange('venue', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />

          <select
            aria-label="Filter by category"
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          >
            <option value="">All Categories</option>
            <option value="concert">Concert</option>
            <option value="conference">Conference</option>
            <option value="sports">Sports</option>
            <option value="theatre">Theatre</option>
            <option value="other">Other</option>
          </select>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min="0"
              aria-label="Minimum price"
              placeholder="Min $"
              value={filters.minPrice}
              onChange={(e) => handleFilterChange('minPrice', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
            <input
              type="number"
              min="0"
              aria-label="Maximum price"
              placeholder="Max $"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <div className="flex items-center gap-2 sm:col-span-2">
            <label className="text-xs font-medium text-slate-500" htmlFor="filter-start-date">
              From
            </label>
            <input
              id="filter-start-date"
              type="date"
              value={filters.startDate}
              onChange={(e) => handleFilterChange('startDate', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
            <label className="text-xs font-medium text-slate-500" htmlFor="filter-end-date">
              To
            </label>
            <input
              id="filter-end-date"
              type="date"
              value={filters.endDate}
              onChange={(e) => handleFilterChange('endDate', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <div className="flex items-center justify-end gap-2 sm:col-span-2">
            <button
              type="button"
              onClick={handleReset}
              className="group inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-50 active:scale-95"
            >
              <RotateCcw className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-180" />
              <span>Reset</span>
            </button>
            <button
              type="submit"
              className="btn-shine rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-violet-500 hover:shadow-md hover:shadow-indigo-500/30 active:scale-95"
            >
              Apply Filters
            </button>
          </div>
        </form>
      </section>

      {successMsg && (
        <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-4 py-3.5 text-sm font-medium text-emerald-800 shadow-sm animate-pop-bounce">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/90 px-4 py-3.5 text-sm text-rose-700 shadow-sm animate-pop-bounce">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="skeleton-shimmer h-72 rounded-3xl" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white/90 p-12 text-center shadow-sm animate-fade-in-up">
          <p className="text-base font-semibold text-slate-800">No upcoming events found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search filters or check back later for new listings.
          </p>
        </div>
      ) : (
        <section className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <EventCard
              key={event.id || event._id}
              event={event}
              index={index}
              onBookClick={(ev) => {
                setBookingError('');
                setSelectedEvent(ev);
              }}
            />
          ))}
        </section>
      )}

      <BookingModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onConfirm={handleConfirmBooking}
        submitting={bookingSubmitting}
        error={bookingError}
      />
    </main>
  );
}
