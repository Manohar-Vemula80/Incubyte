import { Component, Suspense, lazy, useRef, useState } from 'react';
import { CalendarDays, Music, QrCode, Sparkles, Ticket } from 'lucide-react';

function detectWebGLSupport() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function is3DSupported() {
  if (typeof window === 'undefined') return false;
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return !prefersReducedMotion && detectWebGLSupport();
}

const loadConcertStageCanvas = () => import('./ConcertStageCanvas');
const ConcertStageCanvas = lazy(loadConcertStageCanvas);

// Preload 3D chunk immediately on WebGL-capable browsers to eliminate mount waterfall
if (is3DSupported()) {
  void loadConcertStageCanvas();
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function ConcertStageFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#190935] via-[#2e1065] to-[#1e1b4b]">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -top-10 left-1/4 h-72 w-24 origin-top bg-gradient-to-b from-fuchsia-400/35 to-transparent blur-xl animate-spotlight-left" />
      <div className="pointer-events-none absolute -top-10 right-1/4 h-72 w-24 origin-top bg-gradient-to-b from-cyan-400/35 to-transparent blur-xl animate-spotlight-right" />

      <div className="relative flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <div className="pointer-events-none absolute h-40 w-40 rounded-full border border-purple-400/50 animate-orbit-3d" />
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/25 bg-gradient-to-br from-fuchsia-500 via-purple-600 to-cyan-500 text-white shadow-2xl shadow-purple-500/40 animate-float-slow">
            <Music className="h-10 w-10" />
          </div>
        </div>
        <div className="mt-8 flex h-10 items-end gap-1.5">
          {[0, 1, 2, 3, 4, 5, 6].map((b) => (
            <span
              key={b}
              style={{ animationDelay: `${b * 120}ms` }}
              className="h-full w-1.5 origin-bottom rounded-full bg-gradient-to-t from-purple-400 via-pink-400 to-cyan-300 animate-eq-bar"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive 3D holographic concert stage card with WebGL detection,
 * reduced-motion support, mouse parallax tracking, and graceful fallback.
 */
export default function ConcertStageCard() {
  const [canRender3D] = useState(is3DSupported);
  const [mode, setMode] = useState('festival');
  const pointerRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny))
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative select-none overflow-hidden rounded-3xl border border-purple-400/25 bg-gradient-to-br from-[#190935] via-[#2e1065] to-[#1e1b4b] text-white shadow-2xl shadow-indigo-950/40"
    >
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-r from-fuchsia-600/25 via-violet-600/25 to-cyan-500/25 blur-2xl" />

      <div className="relative h-[340px] w-full sm:h-[400px] lg:h-[520px]">
        {canRender3D ? (
          <CanvasErrorBoundary fallback={<ConcertStageFallback />}>
            <Suspense fallback={<ConcertStageFallback />}>
              <ConcertStageCanvas mode={mode} pointerRef={pointerRef} />
            </Suspense>
          </CanvasErrorBoundary>
        ) : (
          <ConcertStageFallback />
        )}

        {/* Top EventPass Branding Overlay */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 bg-gradient-to-b from-[#120626]/80 via-[#120626]/35 to-transparent p-5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-purple-100 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span>EventPass 3D Stage</span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-slate-950/50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400" />
            LIVE
          </span>
        </div>

        {/* Bottom EventPass Concert Details & Interactive Mode Switcher */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120626]/95 via-[#120626]/75 to-transparent p-5 pt-10">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-purple-600/80 to-pink-500/80 backdrop-blur-md">
                <Ticket className="h-5 w-5 text-white" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold tracking-tight sm:text-base">
                  Neon Live Concert
                </p>
                <p className="truncate text-xs text-purple-200/85">
                  Interactive 3D Holographic Stage
                </p>
              </div>
            </div>

            <div className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-white/15 bg-slate-950/55 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-white backdrop-blur-md">
              <QrCode className="h-3.5 w-3.5 text-cyan-300" />
              <span>PASS-2026</span>
            </div>
          </div>

          <div className="my-3 border-t border-dashed border-white/20" />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMode('festival')}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-200 ${
                  mode === 'festival'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm shadow-purple-500/30'
                    : 'bg-white/10 text-purple-100 hover:bg-white/20'
                }`}
              >
                Festival Pulse
              </button>
              <button
                type="button"
                onClick={() => setMode('overdrive')}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-200 ${
                  mode === 'overdrive'
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-sm shadow-cyan-500/30'
                    : 'bg-white/10 text-purple-100 hover:bg-white/20'
                }`}
              >
                Laser Overdrive
              </button>
            </div>

            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-purple-200/90">
              <CalendarDays className="h-3.5 w-3.5 text-pink-300" />
              Instant Entry
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
