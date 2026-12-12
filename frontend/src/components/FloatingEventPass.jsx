import { Ticket, Sparkles, CalendarDays, QrCode } from 'lucide-react';

export default function FloatingEventPass({ compact = false }) {
  return (
    <div
      aria-hidden="true"
      className={`relative select-none ${compact ? 'mx-auto w-full max-w-xs' : 'w-full max-w-[290px]'}`}
    >
      <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-r from-fuchsia-500/35 via-indigo-400/30 to-cyan-400/35 blur-2xl animate-pulse" />

      <div className="holo-sheen relative overflow-hidden rounded-3xl border border-white/25 bg-slate-950/55 p-4 text-white shadow-2xl backdrop-blur-xl animate-pass-float">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
            <Sparkles className="h-3 w-3 text-amber-300" />
            <span>VIP Digital Pass</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400" />
            LIVE
          </span>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-lg shadow-indigo-500/30">
            <Ticket className="h-5 w-5 text-white" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold tracking-tight">EventPass All-Access</p>
            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-indigo-200">
              <CalendarDays className="h-3 w-3 shrink-0" />
              <span>Instant Seat Entry</span>
            </p>
          </div>
        </div>

        <div className="my-3.5 border-t border-dashed border-white/20" />

        <div className="flex items-center justify-between">
          <div className="flex h-5 items-end gap-1">
            {[0, 1, 2, 3, 4, 5, 6].map((bar) => (
              <span
                key={bar}
                style={{ animationDelay: `${bar * 120}ms` }}
                className="h-full w-1 origin-bottom rounded-full bg-gradient-to-t from-indigo-400 to-fuchsia-300 animate-eq-bar"
              />
            ))}
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1 text-[10px] font-mono font-semibold text-indigo-100">
            <QrCode className="h-3.5 w-3.5 text-cyan-300" />
            <span>PASS-2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
