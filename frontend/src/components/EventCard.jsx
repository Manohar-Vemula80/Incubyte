import { CalendarDays, Compass, Cpu, MapPin, Music, Sparkles, Tag, Trophy, Users } from 'lucide-react';

const CATEGORY_THEMES = {
  concert: {
    badge: 'bg-white/90 text-purple-800',
    gradient: 'from-fuchsia-600 via-purple-600 to-indigo-600',
    bar: 'bg-gradient-to-r from-fuchsia-500 to-indigo-500',
    Icon: Music
  },
  conference: {
    badge: 'bg-white/90 text-sky-800',
    gradient: 'from-sky-500 via-blue-600 to-indigo-600',
    bar: 'bg-gradient-to-r from-sky-500 to-indigo-500',
    Icon: Cpu
  },
  sports: {
    badge: 'bg-white/90 text-emerald-800',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    bar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    Icon: Trophy
  },
  theatre: {
    badge: 'bg-white/90 text-amber-800',
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
    bar: 'bg-gradient-to-r from-amber-500 to-rose-500',
    Icon: Sparkles
  },
  default: {
    badge: 'bg-white/90 text-slate-700',
    gradient: 'from-indigo-600 via-violet-600 to-purple-600',
    bar: 'bg-gradient-to-r from-indigo-500 to-violet-500',
    Icon: Compass
  }
};

export default function EventCard({ event, onBookClick, index = 0 }) {
  const isSoldOut = event.seatsAvailable <= 0;
  const hasStarted = new Date(event.dateTime) <= new Date();
  const isDisabled = isSoldOut || hasStarted;
  const isLowSeats = !isDisabled && event.seatsAvailable <= 10;

  const catKey = event.category?.toLowerCase();
  const theme = CATEGORY_THEMES[catKey] || CATEGORY_THEMES.default;
  const CategoryIcon = theme.Icon;

  let buttonLabel = 'Book Tickets';
  if (hasStarted) buttonLabel = 'Event Started';
  else if (isSoldOut) buttonLabel = 'Sold Out';

  return (
    <article
      style={{ animationDelay: `${Math.min(index, 8) * 75}ms` }}
      className="card-3d group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-sm animate-fade-in-up hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-500/15"
    >
      <div>
        <div
          className={`holo-sheen relative flex h-24 items-center justify-between overflow-hidden bg-gradient-to-r px-5 ${theme.gradient}`}
        >
          <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-45" />
          <span className="pointer-events-none absolute bottom-1 left-1/4 h-1.5 w-1.5 rounded-full bg-white/75 animate-particle-rise" />
          <span
            className="pointer-events-none absolute bottom-1 right-1/3 h-1.5 w-1.5 rounded-full bg-white/75 animate-particle-rise"
            style={{ animationDelay: '900ms' }}
          />

          {catKey === 'concert' && (
            <>
              <div className="pointer-events-none absolute -top-4 left-1/3 h-24 w-10 origin-top bg-gradient-to-b from-white/30 to-transparent blur-sm animate-spotlight-left" />
              <div className="pointer-events-none absolute bottom-2 right-16 flex h-7 items-end gap-1 opacity-75">
                {[0, 1, 2, 3].map((b) => (
                  <span
                    key={b}
                    style={{ animationDelay: `${b * 130}ms` }}
                    className="h-full w-1 origin-bottom rounded-full bg-white/80 animate-eq-bar"
                  />
                ))}
              </div>
            </>
          )}

          {catKey === 'theatre' && (
            <>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-8 origin-left bg-gradient-to-r from-rose-900/50 to-transparent animate-curtain-wave" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 origin-right bg-gradient-to-l from-rose-900/50 to-transparent animate-curtain-wave" />
            </>
          )}

          {catKey === 'sports' && (
            <div className="perspective-1000 pointer-events-none absolute right-6 top-2 flex h-16 w-16 items-center justify-center">
              <div className="h-14 w-14 rounded-full border-2 border-dashed border-white/40 animate-orbit-3d" />
            </div>
          )}

          {catKey === 'conference' && (
            <div className="perspective-1000 pointer-events-none absolute right-6 top-2 flex h-16 w-16 items-center justify-center">
              <div className="h-14 w-14 rounded-xl border border-white/40 animate-orbit-3d" />
            </div>
          )}

          <CategoryIcon className="pointer-events-none absolute right-3 top-2 h-14 w-14 rotate-12 text-white/25 transition-transform duration-500 animate-bounce-3d group-hover:rotate-0 group-hover:scale-110" />

          <span
            className={`relative rounded-full px-3 py-1 text-xs font-bold capitalize shadow-sm transition-transform duration-200 group-hover:scale-105 ${theme.badge}`}
          >
            {event.category}
          </span>

          <span className="relative inline-flex items-center gap-1 rounded-lg bg-slate-950/25 px-2.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-sm">
            <Tag className="h-3 w-3" />
            {event.eventCode}
          </span>
        </div>

        <div className="p-5 pb-4">
          <h3 className="text-lg font-bold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-indigo-700">
            {event.name}
          </h3>

          <dl className="mt-3.5 space-y-2.5 text-sm text-slate-600">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors duration-200 group-hover:bg-indigo-50 group-hover:text-indigo-600">
                <MapPin className="h-4 w-4" />
              </span>
              <dd className="truncate font-medium text-slate-700">{event.venue}</dd>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors duration-200 group-hover:bg-indigo-50 group-hover:text-indigo-600">
                <CalendarDays className="h-4 w-4" />
              </span>
              <dd>{new Date(event.dateTime).toLocaleString()}</dd>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors duration-200 group-hover:bg-indigo-50 group-hover:text-indigo-600">
                <Users className="h-4 w-4" />
              </span>
              <dd className="flex flex-1 items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2">
                  {!isDisabled && (
                    <span className="relative flex h-2 w-2">
                      <span
                        className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                          isLowSeats ? 'bg-amber-400' : 'bg-emerald-400'
                        }`}
                      />
                      <span
                        className={`relative inline-flex h-2 w-2 rounded-full ${
                          isLowSeats ? 'bg-amber-500' : 'bg-emerald-500'
                        }`}
                      />
                    </span>
                  )}
                  <span
                    className={
                      isSoldOut
                        ? 'font-semibold text-rose-600'
                        : isLowSeats
                        ? 'font-semibold text-amber-600'
                        : 'font-semibold text-emerald-700'
                    }
                  >
                    {event.seatsAvailable} seats available
                  </span>
                </span>
                {isLowSeats && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700">
                    Selling fast
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-dashed border-slate-200 bg-slate-50/70 px-5 py-4">
        <span className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-slate-200 bg-slate-50" />
        <span className="pointer-events-none absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full border border-slate-200 bg-slate-50" />

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Ticket Price
          </p>
          <p className="text-2xl font-extrabold tracking-tight text-slate-900">
            ${Number(event.ticketPrice).toFixed(2)}
          </p>
        </div>

        <button
          type="button"
          disabled={isDisabled}
          onClick={() => onBookClick(event)}
          className={`btn-shine rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
            isDisabled
              ? 'cursor-not-allowed bg-slate-200 text-slate-500'
              : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-violet-500 hover:shadow-lg hover:shadow-indigo-500/30 active:scale-95'
          }`}
        >
          {buttonLabel}
        </button>
      </div>
    </article>
  );
}
