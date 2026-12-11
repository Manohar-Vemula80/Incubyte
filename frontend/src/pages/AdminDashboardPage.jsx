import { useEffect, useState, useCallback } from 'react';
import { ShieldCheck, PlusCircle, Edit3, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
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

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-rose-800">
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
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Management Panel</h1>
          <p className="text-sm text-slate-500">
            Create, update, and remove events or allocate additional seats.
          </p>
        </div>
      </div>

      {success && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <PlusCircle className="h-5 w-5 text-indigo-600" />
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm uppercase focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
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
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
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
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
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
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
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
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel Edit
                </button>
              )}
              <button
                type="submit"
                className="flex-1 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
              >
                {editingId ? 'Update Event' : 'Create Event'}
              </button>
            </div>
          </form>
        </section>

        <section className="space-y-4 lg:col-span-7">
          <h2 className="text-lg font-bold text-slate-900">Manage Events ({events.length})</h2>

          {loading ? (
            <div className="h-48 animate-pulse rounded-2xl bg-slate-200/70" />
          ) : events.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              No events created yet. Use the form on the left to add your first event.
            </div>
          ) : (
            events.map((ev) => {
              const id = ev.id || ev._id;
              return (
                <article
                  key={id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                          {ev.eventCode}
                        </span>
                        <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium capitalize text-indigo-700">
                          {ev.category}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold text-slate-900">{ev.name}</h3>
                      <p className="text-sm text-slate-600">
                        {ev.venue} · {new Date(ev.dateTime).toLocaleString()}
                      </p>
                      <p className="mt-1 text-sm font-medium text-slate-800">
                        ${Number(ev.ticketPrice).toFixed(2)} ·{' '}
                        <span className="text-indigo-700">{ev.seatsAvailable} seats available</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditClick(ev)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(id, ev.eventCode)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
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
                      className="w-36 rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddSeats(id, ev.eventCode)}
                      className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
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
