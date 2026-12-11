import { CalendarDays, MapPin, Tag, Users } from 'lucide-react';

const CATEGORY_COLORS = {
  concert: 'bg-purple-100 text-purple-800',
  conference: 'bg-sky-100 text-sky-800',
  sports: 'bg-emerald-100 text-emerald-800',
  theatre: 'bg-amber-100 text-amber-800'
};

export default function EventCard({ event, onBookClick }) {
  const isSoldOut = event.seatsAvailable <= 0;
  const hasStarted = new Date(event.dateTime) <= new Date();
  const isDisabled = isSoldOut || hasStarted;

  const badgeStyle =
    CATEGORY_COLORS[event.category?.toLowerCase()] || 'bg-slate-100 text-slate-700';

  let buttonLabel = 'Book Tickets';
  if (hasStarted) buttonLabel = 'Event Started';
  else if (isSoldOut) buttonLabel = 'Sold Out';

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${badgeStyle}`}>
            {event.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-medium text-slate-600">
            <Tag className="h-3 w-3" />
            {event.eventCode}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold text-slate-900">{event.name}</h3>

        <dl className="mt-3 space-y-2 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
            <dd>{event.venue}</dd>
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-slate-400" />
            <dd>{new Date(event.dateTime).toLocaleString()}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-slate-400" />
            <dd>
              <span
                className={
                  isSoldOut
                    ? 'font-semibold text-rose-600'
                    : event.seatsAvailable <= 10
                    ? 'font-semibold text-amber-600'
                    : 'font-semibold text-emerald-700'
                }
              >
                {event.seatsAvailable} seats available
              </span>
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs text-slate-500">Ticket Price</p>
          <p className="text-xl font-bold text-slate-900">${Number(event.ticketPrice).toFixed(2)}</p>
        </div>

        <button
          type="button"
          disabled={isDisabled}
          onClick={() => onBookClick(event)}
          className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            isDisabled
              ? 'cursor-not-allowed bg-slate-200 text-slate-500'
              : 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700'
          }`}
        >
          {buttonLabel}
        </button>
      </div>
    </article>
  );
}
