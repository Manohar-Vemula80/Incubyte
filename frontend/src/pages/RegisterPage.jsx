import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, AlertCircle, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/client';
import ConcertStageCard from '../components/concert3d/ConcertStageCard';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({ name, email, password, role });
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err, 'Registration failed.'));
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
                  <UserPlus className="h-6 w-6" />
                </div>
                <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white">
                  Create your account
                </h1>
                <p className="mt-1 text-sm text-purple-200/80">
                  Join EventPass to discover and book unforgettable live events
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
                  <label htmlFor="reg-name" className="block text-sm font-medium text-purple-100">
                    Full Name
                  </label>
                  <input
                    id="reg-name"
                    name="reg-name"
                    type="text"
                    autoComplete="off"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="mt-1.5 w-full rounded-xl border border-purple-400/30 bg-slate-950/55 px-3.5 py-2.5 text-sm text-white placeholder:text-purple-300/45 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-sm font-medium text-purple-100">
                    Email
                  </label>
                  <input
                    id="reg-email"
                    name="reg-email"
                    type="email"
                    autoComplete="off"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="mt-1.5 w-full rounded-xl border border-purple-400/30 bg-slate-950/55 px-3.5 py-2.5 text-sm text-white placeholder:text-purple-300/45 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="reg-password" className="block text-sm font-medium text-purple-100">
                    Password
                  </label>
                  <input
                    id="reg-password"
                    name="reg-password"
                    type="password"
                    autoComplete="new-password"
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="mt-1.5 w-full rounded-xl border border-purple-400/30 bg-slate-950/55 px-3.5 py-2.5 text-sm text-white placeholder:text-purple-300/45 transition focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                    required
                  />
                </div>

                <div>
                  <span className="block text-sm font-medium text-purple-100">Register As</span>
                  <div className="mt-1.5 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account role">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={role === 'user'}
                      onClick={() => setRole('user')}
                      className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all duration-200 active:scale-[0.98] ${
                        role === 'user'
                          ? 'border-purple-400 bg-purple-600/30 text-white shadow-md shadow-purple-500/20 ring-2 ring-purple-400/40'
                          : 'border-purple-400/25 bg-slate-950/45 text-purple-200 hover:border-purple-400/50 hover:bg-purple-900/30'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          role === 'user'
                            ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-sm'
                            : 'bg-white/10 text-purple-200'
                        }`}
                      >
                        <User className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold leading-tight">User</p>
                        <p className="text-[11px] text-purple-200/75">Book tickets</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      role="radio"
                      aria-checked={role === 'admin'}
                      onClick={() => setRole('admin')}
                      className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all duration-200 active:scale-[0.98] ${
                        role === 'admin'
                          ? 'border-cyan-400 bg-cyan-500/20 text-white shadow-md shadow-cyan-500/20 ring-2 ring-cyan-400/40'
                          : 'border-purple-400/25 bg-slate-950/45 text-purple-200 hover:border-cyan-400/50 hover:bg-purple-900/30'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          role === 'admin'
                            ? 'bg-gradient-to-br from-cyan-500 to-purple-500 text-white shadow-sm'
                            : 'bg-white/10 text-purple-200'
                        }`}
                      >
                        <ShieldCheck className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold leading-tight">Admin</p>
                        <p className="text-[11px] text-purple-200/75">Manage events</p>
                      </div>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-shine w-full rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-fuchsia-500/40 active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-purple-200/80">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
