import { useEffect, useState, useCallback } from 'react';
import { Search, SlidersHorizontal, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { eventsApi, bookingsApi, getErrorMessage } from '../api/client';
import EventCard from '../components/EventCard';
import BookingModal from '../components/BookingModal';

const INITIAL_FILTERS = {
  name: '',
  venue: '',
  category: '',
  startDate: '',
  endDate: '',
  minPrice: '',
  maxPrice: ''
};

export default function EventsDashboardPage() {
  const [events, setEvents] = useState([]);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');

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

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMsg('');
    try {
      const hasAnyFilter = Object.values(filters).some((v) => String(v).trim() !== '');
      const data = hasAnyFilter ? await eventsApi.search(filters) : await eventsApi.getAll();
      setEvents(data.events || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to filter events.'));
    } finally {
      setLoading(false);
    }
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
      <section className="rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 px-6 py-8 text-white shadow-md sm:px-10">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Upcoming Events</h1>
        <p className="mt-2 max-w-2xl text-sm text-indigo-100">
          Discover live concerts, conferences, sports fixtures, and theatre shows. Filter by venue,
          category, dates, or budget and reserve your seats instantly.
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
          <span>Search &amp; Filter Events</span>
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
              className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <input
            type="text"
            aria-label="Filter by venue"
            placeholder="Venue..."
            value={filters.venue}
            onChange={(e) => handleFilterChange('venue', e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />

          <select
            aria-label="Filter by category"
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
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
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
            <input
              type="number"
              min="0"
              aria-label="Maximum price"
              placeholder="Max $"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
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
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
            <label className="text-xs font-medium text-slate-500" htmlFor="filter-end-date">
              To
            </label>
            <input
              id="filter-end-date"
              type="date"
              value={filters.endDate}
              onChange={(e) => handleFilterChange('endDate', e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <div className="flex items-center justify-end gap-2 sm:col-span-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              Apply Filters
            </button>
          </div>
        </form>
      </section>

      {successMsg && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-64 animate-pulse rounded-2xl bg-slate-200/70" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-semibold text-slate-800">No upcoming events found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search filters or check back later for new listings.
          </p>
        </div>
      ) : (
        <section className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event.id || event._id}
              event={event}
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
