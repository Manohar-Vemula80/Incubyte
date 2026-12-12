import { useEffect, useState } from 'react';
import { Ticket, Sparkles, Music, Trophy, Cpu, QrCode, CalendarDays } from 'lucide-react';

const SCENES = [
  {
    id: 'concert',
    label: 'Concert',
    title: 'Neon Live Concert',
    subtitle: '3D Stage Lasers & Soundwave',
    gradient: 'from-fuchsia-700 via-purple-700 to-indigo-800',
    glow: 'from-fuchsia-500/45 via-purple-500/40 to-indigo-500/45',
    badge: 'CON-2026',
    particleColor: 'bg-fuchsia-300',
    Icon: Music
  },
  {
    id: 'theatre',
    label: 'Theatre',
    title: 'Grand Theatre Night',
    subtitle: '3D Curtain Reveal & Spotlight',
    gradient: 'from-rose-700 via-amber-600 to-orange-700',
    glow: 'from-amber-400/45 via-rose-500/40 to-orange-500/45',
    badge: 'THT-2026',
    particleColor: 'bg-amber-200',
    Icon: Sparkles
  },
  {
    id: 'sports',
    label: 'Playground',
    title: 'Arena & Playground',
    subtitle: '3D Stadium Orbit & Floodlights',
    gradient: 'from-emerald-700 via-teal-600 to-cyan-700',
    glow: 'from-emerald-400/45 via-teal-400/40 to-cyan-400/45',
    badge: 'SPT-2026',
    particleColor: 'bg-emerald-200',
    Icon: Trophy
  },
  {
    id: 'conference',
    label: 'Conference',
    title: 'Tech & AI Summit',
    subtitle: '3D Holographic Cube Dome',
    gradient: 'from-sky-700 via-blue-700 to-indigo-800',
    glow: 'from-sky-400/45 via-blue-500/40 to-indigo-500/45',
    badge: 'TECH-2026',
    particleColor: 'bg-cyan-200',
    Icon: Cpu
  }
];

const PARTICLES = [
  { left: '12%', delay: '0ms', size: 'h-1.5 w-1.5' },
  { left: '26%', delay: '650ms', size: 'h-2 w-2' },
  { left: '44%', delay: '1200ms', size: 'h-1.5 w-1.5' },
  { left: '62%', delay: '400ms', size: 'h-2 w-2' },
  { left: '78%', delay: '950ms', size: 'h-1.5 w-1.5' },
  { left: '89%', delay: '1500ms', size: 'h-2 w-2' }
];

function SceneVisual3D({ scene, isPanel }) {
  const SceneIcon = scene.Icon;

  return (
    <div
      key={scene.id}
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-slate-950/55 animate-scale-in ${
        isPanel ? 'h-64' : 'h-48'
      }`}
    >
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />

      <div className="stage-floor-3d pointer-events-none absolute -bottom-10 inset-x-[-20%] h-28 opacity-55" />

      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          style={{ left: p.left, animationDelay: p.delay }}
          className={`pointer-events-none absolute bottom-4 rounded-full ${p.size} ${scene.particleColor} blur-[0.5px] animate-particle-rise`}
        />
      ))}

      {scene.id === 'concert' && (
        <>
          <div className="pointer-events-none absolute -top-8 left-[18%] h-56 w-20 origin-top bg-gradient-to-b from-fuchsia-300/45 to-transparent blur-md animate-spotlight-left" />
          <div className="pointer-events-none absolute -top-8 left-1/2 h-56 w-20 -translate-x-1/2 origin-top bg-gradient-to-b from-purple-300/35 to-transparent blur-md animate-pulse" />
          <div className="pointer-events-none absolute -top-8 right-[18%] h-56 w-20 origin-top bg-gradient-to-b from-cyan-300/45 to-transparent blur-md animate-spotlight-right" />

          <div className="relative flex items-end gap-2.5">
            <div className="flex h-16 items-end gap-1.5">
              {[0, 1, 2, 3].map((b) => (
                <span
                  key={b}
                  style={{ animationDelay: `${b * 110}ms` }}
                  className="h-full w-1.5 origin-bottom rounded-full bg-gradient-to-t from-fuchsia-400 to-cyan-300 animate-eq-bar"
                />
              ))}
            </div>

            <div className="relative flex items-center justify-center">
              <span className="pointer-events-none absolute h-20 w-20 rounded-full border border-fuchsia-300/60 animate-ring-expand" />
              <span
                className="pointer-events-none absolute h-20 w-20 rounded-full border border-cyan-300/50 animate-ring-expand"
                style={{ animationDelay: '1.1s' }}
              />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/25 bg-gradient-to-br from-fuchsia-500 to-indigo-600 text-white shadow-2xl shadow-fuchsia-500/40 animate-bounce-3d">
                <SceneIcon className="h-8 w-8" />
              </div>
            </div>

            <div className="flex h-16 items-end gap-1.5">
              {[3, 2, 1, 0].map((b) => (
                <span
                  key={b}
                  style={{ animationDelay: `${b * 110}ms` }}
                  className="h-full w-1.5 origin-bottom rounded-full bg-gradient-to-t from-indigo-400 to-pink-300 animate-eq-bar"
                />
              ))}
            </div>
          </div>
        </>
      )}

      {scene.id === 'theatre' && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-amber-500/45 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 origin-left rounded-r-3xl bg-gradient-to-r from-rose-700/90 via-rose-600/65 to-transparent animate-curtain-wave" />
          <div
            className="pointer-events-none absolute inset-y-0 left-6 w-10 origin-left rounded-r-3xl bg-gradient-to-r from-rose-800/65 to-transparent animate-curtain-wave"
            style={{ animationDelay: '300ms' }}
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 origin-right rounded-l-3xl bg-gradient-to-l from-rose-700/90 via-rose-600/65 to-transparent animate-curtain-wave" />
          <div
            className="pointer-events-none absolute inset-y-0 right-6 w-10 origin-right rounded-l-3xl bg-gradient-to-l from-rose-800/65 to-transparent animate-curtain-wave"
            style={{ animationDelay: '300ms' }}
          />
          <div className="pointer-events-none absolute -top-6 left-1/2 h-56 w-36 -translate-x-1/2 bg-gradient-to-b from-amber-300/45 via-amber-200/15 to-transparent blur-md" />

          <div className="perspective-1000 relative flex items-center justify-center">
            <div className="pointer-events-none absolute h-32 w-32 rounded-full border border-amber-300/55 animate-orbit-3d" />
            <span className="pointer-events-none absolute h-20 w-20 rounded-full border border-amber-200/60 animate-ring-expand" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-300/50 bg-gradient-to-br from-amber-400 to-rose-600 text-white shadow-2xl shadow-amber-500/40 animate-bounce-3d">
              <SceneIcon className="h-8 w-8" />
            </div>
          </div>
        </>
      )}

      {scene.id === 'sports' && (
        <>
          <div className="pointer-events-none absolute -top-6 left-6 h-48 w-16 origin-top bg-gradient-to-b from-emerald-300/40 to-transparent blur-md animate-spotlight-left" />
          <div className="pointer-events-none absolute -top-6 right-6 h-48 w-16 origin-top bg-gradient-to-b from-cyan-300/40 to-transparent blur-md animate-spotlight-right" />

          <div className="perspective-1000 relative flex items-center justify-center">
            <div className="pointer-events-none absolute h-36 w-36 rounded-full border-2 border-dashed border-emerald-300/75 animate-orbit-3d" />
            <div
              className="pointer-events-none absolute h-28 w-28 rounded-full border border-cyan-300/65 animate-orbit-3d"
              style={{ animationDirection: 'reverse', animationDuration: '3.2s' }}
            />
            <span className="pointer-events-none absolute h-20 w-20 rounded-full border border-emerald-300/60 animate-ring-expand" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-200/35 bg-gradient-to-br from-emerald-400 to-teal-600 text-white shadow-2xl shadow-emerald-500/40 animate-bounce-3d">
              <SceneIcon className="h-8 w-8" />
            </div>
          </div>
        </>
      )}

      {scene.id === 'conference' && (
        <div className="perspective-1000 relative flex items-center justify-center">
          <div className="pointer-events-none absolute h-36 w-36 rounded-3xl border border-sky-300/55 animate-orbit-3d" />
          <div className="pointer-events-none absolute h-28 w-28 rounded-2xl border border-indigo-300/55 animate-cube-3d" />
          <span className="pointer-events-none absolute h-20 w-20 rounded-full border border-cyan-300/60 animate-ring-expand" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-200/40 bg-gradient-to-br from-sky-400 to-indigo-600 text-white shadow-2xl shadow-sky-500/40 animate-float-slow">
            <SceneIcon className="h-8 w-8" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function FloatingEventPass({ variant = 'hero' }) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SCENES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  const scene = SCENES[activeIdx];
  const isPanel = variant === 'panel';

  return (
    <div
      className={`perspective-1000 relative select-none ${
        isPanel ? 'w-full' : 'w-full max-w-[360px]'
      }`}
    >
      <div
        className={`pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-r blur-2xl transition-all duration-700 animate-pulse ${scene.glow}`}
      />

      <div
        className={`holo-sheen preserve-3d relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br ${scene.gradient} text-white shadow-2xl transition-all duration-700 animate-tilt-3d ${
          isPanel ? 'min-h-[500px] p-7' : 'p-5'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>EventPass 3D Stage</span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/35 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400" />
              LIVE
            </span>
          </div>

          <div className="mt-4">
            <SceneVisual3D scene={scene} isPanel={isPanel} />
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm animate-glow-pulse">
                <Ticket className="h-5 w-5 text-white" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-extrabold tracking-tight">{scene.title}</p>
                <p className="truncate text-xs text-white/80">{scene.subtitle}</p>
              </div>
            </div>

            <div className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-slate-950/35 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-white">
              <QrCode className="h-3.5 w-3.5 text-cyan-300" />
              <span>{scene.badge}</span>
            </div>
          </div>

          <div className="my-4 border-t border-dashed border-white/25" />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {SCENES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-200 active:scale-95 ${
                    idx === activeIdx
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'bg-white/15 text-white/90 hover:bg-white/25'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {isPanel && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-white/85">
                <CalendarDays className="h-3.5 w-3.5" />
                Instant Entry
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
