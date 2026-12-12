import { useEffect, useState, useCallback, useMemo } from 'react';
import {
  ShieldCheck,
  PlusCircle,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  Ticket,
  Layers,
  Search,
  Sparkles,
  MapPin
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { eventsApi, getErrorMessage } from '../api/client';

const EMPTY_FORM = {
  eventCode: '',
  name: '',
  venue: '',
  category: 'concert',
  dateTime: '',
  ticketPrice: '',
  seatsAvailable: ''
};

const CATEGORY_ACCENTS = {
  concert: {
    bar: 'from-fuchsia-500 to-indigo-500',
    badge: 'bg-purple-100 text-purple-800'
  },
  conference: {
    bar: 'from-sky-500 to-indigo-500',
    badge: 'bg-sky-100 text-sky-800'
  },
  sports: {
    bar: 'from-emerald-500 to-teal-500',
    badge: 'bg-emerald-100 text-emerald-800'
  },
  theatre: {
    bar: 'from-amber-500 to-rose-500',
    badge: 'bg-amber-100 text-amber-800'
  },
  other: {
    bar: 'from-indigo-500 to-violet-500',
    badge: 'bg-slate-100 text-slate-700'
  }
};

function toDateTimeLocal(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

export default function AdminDashboardPage() {
  const { isAdmin } = useAuth();
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [seatAdditions, setSeatAdditions] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchEvents = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const data = await eventsApi.getAll({ includePast: true });
      setEvents(data.events || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load events.'));
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const inventoryStats = useMemo(() => {
    const now = new Date();
    const upcomingCount = events.filter((ev) => new Date(ev.dateTime) > now).length;
    const totalSeats = events.reduce((sum, ev) => sum + (Number(ev.seatsAvailable) || 0), 0);
    return {
      total: events.length,
      upcoming: upcomingCount,
      totalSeats
    };
  }, [events]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return events;
    return events.filter(
      (ev) =>
        ev.name?.toLowerCase().includes(q) ||
        ev.eventCode?.toLowerCase().includes(q) ||
        ev.venue?.toLowerCase().includes(q) ||
        ev.category?.toLowerCase().includes(q)
    );
  }, [events, searchQuery]);

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-rose-200 bg-rose-50/90 p-8 text-rose-800 shadow-sm animate-pop-bounce">
          <h1 className="text-xl font-bold">Administrator Access Required</h1>
          <p className="mt-2 text-sm">You do not have permission to manage events or seat inventory.</p>
        </div>
      </main>
    );
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const payload = {
      eventCode: form.eventCode,
      name: form.name,
      venue: form.venue,
      category: form.category,
      dateTime: new Date(form.dateTime).toISOString(),
      ticketPrice: Number(form.ticketPrice),
      seatsAvailable: Number(form.seatsAvailable)
    };

    try {
      if (editingId) {
        await eventsApi.update(editingId, payload);
        setSuccess(`Updated event ${payload.eventCode.toUpperCase()} successfully.`);
      } else {
        await eventsApi.create(payload);
        setSuccess(`Created event ${payload.eventCode.toUpperCase()} successfully.`);
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      await fetchEvents();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to save event.'));
    }
  };

  const handleEditClick = (ev) => {
    setEditingId(ev.id || ev._id);
    setForm({
      eventCode: ev.eventCode,
      name: ev.name,
      venue: ev.venue,
      category: ev.category,
      dateTime: toDateTimeLocal(ev.dateTime),
      ticketPrice: String(ev.ticketPrice),
      seatsAvailable: String(ev.seatsAvailable)
    });
    setError('');
    setSuccess('');
  };

  const handleDelete = async (id, code) => {
    setError('');
    setSuccess('');
    try {
      await eventsApi.remove(id);
      setEvents((prev) => prev.filter((ev) => (ev.id || ev._id) !== id));
      setSuccess(`Deleted event ${code}.`);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete event.'));
    }
  };

  const handleAddSeats = async (id, code) => {
    const seats = Number(seatAdditions[id] || 0);
    if (!Number.isInteger(seats) || seats < 1) {
      setError('Enter a whole number of at least 1 seat to add.');
      return;
    }

    setError('');
    setSuccess('');
    try {
      const data = await eventsApi.addSeats(id, seats);
      setEvents((prev) => prev.map((ev) => ((ev.id || ev._id) === id ? data.event : ev)));
      setSeatAdditions((prev) => ({ ...prev, [id]: '' }));
      setSuccess(`Added ${seats} seats to ${code}.`);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to add seats.'));
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-800 to-violet-700 bg-[length:200%_200%] px-6 py-8 text-white shadow-xl animate-gradient-shift animate-fade-in-up sm:px-8">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-fuchsia-400/20 blur-3xl animate-float-slow" />
        <div
          className="pointer-events-none absolute -bottom-16 right-28 h-48 w-48 rounded-full bg-sky-400/20 blur-3xl animate-float-reverse"
          style={{ animationDelay: '1.5s' }}
        />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-md animate-glow-pulse">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-[11px] font-semibold text-indigo-100 backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-amber-300" />
                <span>Event Inventory &amp; Controls</span>
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Admin Management Panel
              </h1>
              <p className="mt-1 text-sm text-indigo-100">
                Create, update, and remove events or allocate additional seats.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold backdrop-blur-md">
              <Layers className="h-4 w-4 text-sky-300" />
              <span>{inventoryStats.total} Total Events</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold backdrop-blur-md">
              <CalendarDays className="h-4 w-4 text-emerald-300" />
              <span>{inventoryStats.upcoming} Upcoming</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold backdrop-blur-md">
              <Ticket className="h-4 w-4 text-amber-300" />
              <span>{inventoryStats.totalSeats} Total Seats</span>
            </div>
          </div>
        </div>
      </section>

      {success && (
        <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-4 py-3.5 text-sm font-medium text-emerald-800 shadow-sm animate-pop-bounce">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/90 px-4 py-3.5 text-sm text-rose-700 shadow-sm animate-pop-bounce">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <section
          style={{ animationDelay: '70ms' }}
          className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm backdrop-blur-md animate-fade-in-up transition-shadow duration-300 hover:shadow-lg lg:sticky lg:top-24 lg:col-span-5"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500" />
          <h2 className="flex items-center gap-2.5 text-lg font-bold text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <PlusCircle className="h-5 w-5" />
            </span>
            <span>{editingId ? 'Update Event' : 'Create New Event'}</span>
          </h2>

          <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="ev-code" className="block text-sm font-medium text-slate-700">
                  Event Code
                </label>
                <input
                  id="ev-code"
                  type="text"
                  value={form.eventCode}
                  onChange={(e) => setForm({ ...form, eventCode: e.target.value })}
                  placeholder="CON-2026"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm uppercase transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  required
                />
              </div>

              <div>
                <label htmlFor="ev-category" className="block text-sm font-medium text-slate-700">
                  Category
                </label>
                <select
                  id="ev-category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                >
                  <option value="concert">Concert</option>
                  <option value="conference">Conference</option>
                  <option value="sports">Sports</option>
                  <option value="theatre">Theatre</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="ev-name" className="block text-sm font-medium text-slate-700">
                Event Name
              </label>
              <input
                id="ev-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Summer Music Festival"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                required
              />
            </div>

            <div>
              <label htmlFor="ev-venue" className="block text-sm font-medium text-slate-700">
                Venue
              </label>
              <input
                id="ev-venue"
                type="text"
                value={form.venue}
                onChange={(e) => setForm({ ...form, venue: e.target.value })}
                placeholder="Grand Arena"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                required
              />
            </div>

            <div>
              <label htmlFor="ev-datetime" className="block text-sm font-medium text-slate-700">
                Date &amp; Time
              </label>
              <input
                id="ev-datetime"
                type="datetime-local"
                value={form.dateTime}
                onChange={(e) => setForm({ ...form, dateTime: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="ev-price" className="block text-sm font-medium text-slate-700">
                  Ticket Price ($)
                </label>
                <input
                  id="ev-price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.ticketPrice}
                  onChange={(e) => setForm({ ...form, ticketPrice: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  required
                />
              </div>

              <div>
                <label htmlFor="ev-seats" className="block text-sm font-medium text-slate-700">
                  Seats Available
                </label>
                <input
                  id="ev-seats"
                  type="number"
                  min="0"
                  step="1"
                  value={form.seatsAvailable}
                  onChange={(e) => setForm({ ...form, seatsAvailable: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  required
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(EMPTY_FORM);
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 active:scale-95"
                >
                  Cancel Edit
                </button>
              )}
              <button
                type="submit"
                className="btn-shine flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-violet-500 hover:shadow-lg hover:shadow-indigo-500/30 active:scale-[0.98]"
              >
                {editingId ? 'Update Event' : 'Create Event'}
              </button>
            </div>
          </form>
        </section>

        <section className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md animate-fade-in-up">
            <h2 className="text-lg font-bold text-slate-900">Manage Events ({events.length})</h2>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                aria-label="Filter managed events"
                placeholder="Quick filter list..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-1.5 pl-9 pr-3 text-xs transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2].map((n) => (
                <div key={n} className="skeleton-shimmer h-44 rounded-3xl" />
              ))}
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white/90 p-10 text-center text-sm text-slate-500 shadow-sm animate-fade-in-up">
              {events.length === 0
                ? 'No events created yet. Use the form on the left to add your first event.'
                : 'No events match your quick filter.'}
            </div>
          ) : (
            filteredEvents.map((ev, index) => {
              const id = ev.id || ev._id;
              const accent =
                CATEGORY_ACCENTS[ev.category?.toLowerCase()] || CATEGORY_ACCENTS.other;
              const isPast = new Date(ev.dateTime) <= new Date();
              const isSoldOut = ev.seatsAvailable <= 0;
              const seatPercent = isSoldOut
                ? 0
                : Math.min(100, Math.max(10, Math.round((ev.seatsAvailable / 150) * 100)));

              return (
                <article
                  key={id}
                  style={{ animationDelay: `${Math.min(index, 8) * 55}ms` }}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 p-5 shadow-sm backdrop-blur-sm animate-fade-in-up transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10"
                >
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-85 transition-opacity group-hover:opacity-100 ${accent.bar}`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-bold text-slate-700 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-700">
                          {ev.eventCode}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${accent.badge}`}
                        >
                          {ev.category}
                        </span>
                        {!isPast && !isSoldOut && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                            Live
                          </span>
                        )}
                        {isPast && (
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                            Past
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-bold text-slate-900 transition-colors group-hover:text-indigo-700">
                        {ev.name}
                      </h3>

                      <p className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                          {ev.venue}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3.5 w-3.5 text-indigo-500" />
                          {new Date(ev.dateTime).toLocaleString()}
                        </span>
                      </p>

                      <p className="text-sm font-semibold text-slate-800">
                        ${Number(ev.ticketPrice).toFixed(2)}{' '}
                        <span className="text-slate-300">·</span>{' '}
                        <span
                          className={
                            isSoldOut ? 'text-rose-600' : 'text-indigo-700'
                          }
                        >
                          {ev.seatsAvailable} seats available
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditClick(ev)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(id, ev.eventCode)}
                        className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-600 hover:text-white active:scale-95"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r transition-all duration-500 ${accent.bar}`}
                      style={{ width: `${seatPercent}%` }}
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-dashed border-slate-200 pt-3.5">
                    <input
                      type="number"
                      min="1"
                      step="1"
                      aria-label={`Add seats for ${ev.eventCode}`}
                      placeholder="Seats to add"
                      value={seatAdditions[id] || ''}
                      onChange={(e) =>
                        setSeatAdditions((prev) => ({ ...prev, [id]: e.target.value }))
                      }
                      className="w-36 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddSeats(id, ev.eventCode)}
                      className="btn-shine rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-600 active:scale-95"
                    >
                      Add Seats
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </div>
    </main>
  );
}
