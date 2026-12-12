import { CalendarDays, Compass, Cpu, MapPin, Music, Sparkles, Tag, Trophy, Users } from 'lucide-react';

const CATEGORY_THEMES = {
  concert: {
    badge: 'bg-slate-950/55 text-fuchsia-200 border border-fuchsia-300/35',
    gradient: 'from-fuchsia-700 via-purple-700 to-indigo-800',
    Icon: Music
  },
  conference: {
    badge: 'bg-slate-950/55 text-cyan-200 border border-cyan-300/35',
    gradient: 'from-sky-600 via-blue-700 to-indigo-800',
    Icon: Cpu
  },
  sports: {
    badge: 'bg-slate-950/55 text-emerald-200 border border-emerald-300/35',
    gradient: 'from-emerald-600 via-teal-700 to-cyan-800',
    Icon: Trophy
  },
  theatre: {
    badge: 'bg-slate-950/55 text-amber-200 border border-amber-300/35',
    gradient: 'from-rose-700 via-amber-600 to-orange-700',
    Icon: Sparkles
  },
  default: {
    badge: 'bg-slate-950/55 text-purple-100 border border-purple-300/35',
    gradient: 'from-purple-700 via-violet-700 to-indigo-800',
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
      className="card-3d group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-purple-400/25 bg-[#170933]/85 text-white shadow-xl shadow-purple-950/50 backdrop-blur-xl animate-fade-in-up hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-purple-500/25"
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
              <div className="pointer-events-none absolute inset-y-0 left-0 w-8 origin-left bg-gradient-to-r from-rose-950/60 to-transparent animate-curtain-wave" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 origin-right bg-gradient-to-l from-rose-950/60 to-transparent animate-curtain-wave" />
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
            className={`relative rounded-full px-3 py-1 text-xs font-bold capitalize backdrop-blur-md transition-transform duration-200 group-hover:scale-105 ${theme.badge}`}
          >
            {event.category}
          </span>

          <span className="relative inline-flex items-center gap-1 rounded-lg border border-white/15 bg-slate-950/45 px-2.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-sm">
            <Tag className="h-3 w-3 text-cyan-300" />
            {event.eventCode}
          </span>
        </div>

        <div className="p-5 pb-4">
          <h3 className="text-lg font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-cyan-200">
            {event.name}
          </h3>

          <dl className="mt-3.5 space-y-2.5 text-sm text-purple-200/85">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-purple-400/20 bg-purple-500/15 text-cyan-300 transition-colors duration-200 group-hover:bg-cyan-500/20">
                <MapPin className="h-4 w-4" />
              </span>
              <dd className="truncate font-medium text-purple-100">{event.venue}</dd>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-purple-400/20 bg-purple-500/15 text-pink-300 transition-colors duration-200 group-hover:bg-pink-500/20">
                <CalendarDays className="h-4 w-4" />
              </span>
              <dd>{new Date(event.dateTime).toLocaleString()}</dd>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-purple-400/20 bg-purple-500/15 text-purple-200 transition-colors duration-200 group-hover:bg-purple-500/30">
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
                          isLowSeats ? 'bg-amber-400' : 'bg-emerald-400'
                        }`}
                      />
                    </span>
                  )}
                  <span
                    className={
                      isSoldOut
                        ? 'font-semibold text-rose-400'
                        : isLowSeats
                        ? 'font-semibold text-amber-300'
                        : 'font-semibold text-emerald-300'
                    }
                  >
                    {event.seatsAvailable} seats available
                  </span>
                </span>
                {isLowSeats && (
                  <span className="rounded-full border border-amber-400/30 bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-200">
                    Selling fast
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-dashed border-purple-400/25 bg-slate-950/45 px-5 py-4">
        <span className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-purple-400/25 bg-[#14072b]" />
        <span className="pointer-events-none absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full border border-purple-400/25 bg-[#14072b]" />

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-300/75">
            Ticket Price
          </p>
          <p className="text-2xl font-extrabold tracking-tight text-white">
            ${Number(event.ticketPrice).toFixed(2)}
          </p>
        </div>

        <button
          type="button"
          disabled={isDisabled}
          onClick={() => onBookClick(event)}
          className={`btn-shine rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
            isDisabled
              ? 'cursor-not-allowed border border-white/10 bg-white/10 text-purple-300/50'
              : 'bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 text-white shadow-md shadow-purple-500/30 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-fuchsia-500/40 active:scale-95'
          }`}
        >
          {buttonLabel}
        </button>
      </div>
    </article>
  );
}
