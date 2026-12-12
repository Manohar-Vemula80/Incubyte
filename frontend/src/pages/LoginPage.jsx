import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Ticket, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/client';
import ConcertStageCard from '../components/concert3d/ConcertStageCard';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login({ email, password });
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err, 'Invalid email or password.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-[calc(100vh-4.1rem)] items-center overflow-hidden bg-gradient-to-br from-[#0d041f] via-[#190935] to-[#130728] px-4 py-10 sm:px-6 lg:px-8">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-25" />
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-purple-600/25 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl animate-float-reverse" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-600/15 blur-3xl animate-pulse" />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-6 animate-fade-in-up">
          <ConcertStageCard />
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <div className="relative mx-auto max-w-md animate-fade-in-up">
            <div className="pointer-events-none -inset-1 absolute rounded-3xl bg-gradient-to-r from-purple-500/30 via-fuchsia-500/25 to-cyan-400/30 blur-xl" />

            <div className="relative overflow-hidden rounded-3xl border border-purple-400/30 bg-[#170933]/85 p-8 text-white shadow-2xl shadow-purple-950/70 backdrop-blur-xl transition-all duration-300 hover:border-purple-400/50">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 bg-[length:200%_200%] animate-gradient-shift" />

              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-purple-500 via-fuchsia-500 to-cyan-400 text-white shadow-lg shadow-purple-500/40 animate-float-slow animate-glow-pulse">
                  <Ticket className="h-6 w-6" />
                </div>
                <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white">
                  Welcome back
                </h1>
                <p className="mt-1 text-sm text-purple-200/80">
                  Sign in to browse upcoming events and manage your tickets
                </p>
              </div>

              {error && (
                <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-950/60 px-3.5 py-2.5 text-sm text-rose-200 animate-pop-bounce">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} autoComplete="off" className="mt-6 space-y-4">
                <div>
                  <label htmlFor="login-email" className="block text-sm font-medium text-purple-100">
                    Email
                  </label>
                  <input
                    id="login-email"
                    name="login-email"
                    type="email"
                    autoComplete="off"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-purple-400/30 bg-slate-950/55 px-3.5 py-2.5 text-sm text-white placeholder:text-purple-300/45 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="login-password" className="block text-sm font-medium text-purple-100">
                    Password
                  </label>
                  <input
                    id="login-password"
                    name="login-password"
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="mt-1.5 w-full rounded-xl border border-purple-400/30 bg-slate-950/55 px-3.5 py-2.5 text-sm text-white placeholder:text-purple-300/45 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-shine w-full rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-fuchsia-500/40 active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-purple-200/80">
                Don&apos;t have an account?{' '}
                <Link
                  to="/register"
                  className="font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  Create one now
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
