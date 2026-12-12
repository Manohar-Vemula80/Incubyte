import { useState } from 'react';
import { X, Ticket, Plus, Minus, MapPin, Users } from 'lucide-react';

export default function BookingModal({ event, onClose, onConfirm, submitting, error }) {
  const [tickets, setTickets] = useState(1);

  if (!event) return null;

  const parsedTickets = Number(tickets);
  const isValidCount =
    Number.isInteger(parsedTickets) &&
    parsedTickets >= 1 &&
    parsedTickets <= event.seatsAvailable;
  const totalPrice = isValidCount ? parsedTickets * Number(event.ticketPrice) : 0;

  const adjustTickets = (delta) => {
    const base = Number.isInteger(parsedTickets) ? parsedTickets : 1;
    const next = Math.min(event.seatsAvailable, Math.max(1, base + delta));
    setTickets(next);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValidCount) {
      onConfirm(event.id || event._id, parsedTickets);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090218]/75 p-4 backdrop-blur-md animate-backdrop-fade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-purple-400/35 bg-[#170933]/95 text-white shadow-2xl shadow-purple-950/80 backdrop-blur-xl animate-scale-in">
        <div className="relative bg-gradient-to-r from-purple-700 via-fuchsia-600 to-cyan-600 px-6 py-5 text-white">
          <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-30" />
          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-white backdrop-blur-sm animate-glow-pulse">
                <Ticket className="h-5 w-5" />
              </span>
              <div>
                <h2 id="booking-modal-title" className="text-lg font-bold">
                  Book Tickets
                </h2>
                <p className="text-xs text-purple-100">
                  {event.name} ({event.eventCode})
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking dialog"
              className="rounded-xl p-1.5 text-white/85 transition-all duration-200 hover:rotate-90 hover:bg-white/15 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="space-y-2 rounded-2xl border border-purple-400/25 bg-slate-950/55 p-4 text-sm text-purple-200">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-cyan-300" />
              <span className="font-medium text-white">Venue:</span> {event.venue}
            </p>
            <p className="flex items-center gap-2">
              <Users className="h-4 w-4 text-pink-300" />
              <span className="font-medium text-white">Available Seats:</span>{' '}
              {event.seatsAvailable}
            </p>
            <p className="flex items-center gap-2">
              <Ticket className="h-4 w-4 text-purple-300" />
              <span className="font-medium text-white">Price per Ticket:</span> $
              {Number(event.ticketPrice).toFixed(2)}
            </p>
          </div>

          <div>
            <label htmlFor="ticket-qty" className="block text-sm font-semibold text-purple-100">
              Number of Tickets
            </label>
            <div className="mt-1.5 flex items-center gap-2">
              <button
                type="button"
                aria-label="Decrease tickets"
                onClick={() => adjustTickets(-1)}
                disabled={parsedTickets <= 1}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/30 bg-slate-950/55 text-purple-100 transition hover:border-cyan-400 hover:bg-purple-900/40 active:scale-95 disabled:opacity-40"
              >
                <Minus className="h-4 w-4" />
              </button>
              <input
                id="ticket-qty"
                type="number"
                min={1}
                max={event.seatsAvailable}
                step={1}
                value={tickets}
                onChange={(e) => setTickets(e.target.value)}
                className="w-full rounded-xl border border-purple-400/30 bg-slate-950/55 px-3.5 py-2 text-center text-sm font-semibold text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                required
              />
              <button
                type="button"
                aria-label="Increase tickets"
                onClick={() => adjustTickets(1)}
                disabled={parsedTickets >= event.seatsAvailable}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/30 bg-slate-950/55 text-purple-100 transition hover:border-cyan-400 hover:bg-purple-900/40 active:scale-95 disabled:opacity-40"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            {!isValidCount && (
              <p className="mt-1 text-xs text-rose-400">
                Enter a whole number between 1 and {event.seatsAvailable}.
              </p>
            )}
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-purple-400/30 bg-gradient-to-r from-purple-600/25 via-fuchsia-600/20 to-cyan-500/20 px-4 py-3.5">
            <span className="text-sm font-semibold text-purple-100">Total Amount</span>
            <span className="text-xl font-extrabold text-cyan-300">${totalPrice.toFixed(2)}</span>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-400/40 bg-rose-950/60 px-3.5 py-2.5 text-sm text-rose-200 animate-scale-in">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-purple-400/30 bg-white/5 px-4 py-2.5 text-sm font-medium text-purple-100 transition-colors duration-200 hover:bg-white/10 active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValidCount || submitting}
              className="btn-shine rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-fuchsia-500/40 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
