import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Ticket, Calendar, BookmarkCheck, ShieldCheck, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 text-white shadow-md shadow-purple-500/30'
        : 'text-purple-200 hover:text-white hover:bg-purple-500/20'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-purple-400/20 bg-[#120628]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-purple-500 via-fuchsia-500 to-cyan-400 text-white shadow-md shadow-purple-500/35 animate-glow-pulse transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
            <Ticket className="h-5 w-5" />
          </span>
          <div>
            <span className="bg-gradient-to-r from-white via-purple-200 to-cyan-300 bg-clip-text text-lg font-extrabold tracking-tight text-transparent">
              EventPass
            </span>
            <span className="ml-2 hidden rounded-full border border-purple-400/30 bg-purple-500/20 px-2.5 py-0.5 text-xs font-semibold text-purple-100 sm:inline-block">
              Ticket Hub
            </span>
          </div>
        </Link>

        {isAuthenticated ? (
          <div className="flex items-center gap-2 sm:gap-4">
            <nav className="flex items-center gap-1">
              <NavLink to="/" end className={navLinkClass}>
                <Calendar className="h-4 w-4" />
                <span>Events</span>
              </NavLink>
              <NavLink to="/my-bookings" className={navLinkClass}>
                <BookmarkCheck className="h-4 w-4" />
                <span>My Bookings</span>
              </NavLink>
              {isAdmin && (
                <NavLink to="/admin" className={navLinkClass}>
                  <ShieldCheck className="h-4 w-4" />
                  <span>Admin Panel</span>
                </NavLink>
              )}
            </nav>

            <div className="hidden items-center gap-3 border-l border-purple-400/25 pl-4 sm:flex">
              <div className="text-right">
                <p className="text-xs font-semibold text-white">{user.name}</p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                  {user.role}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-purple-400/30 bg-white/5 px-3 py-1.5 text-xs font-semibold text-purple-100 transition-all duration-200 hover:border-rose-400/50 hover:bg-rose-500/20 hover:text-rose-200 active:scale-95"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-purple-200 transition-colors hover:bg-purple-500/20 hover:text-white"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="btn-shine rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-purple-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-fuchsia-500/35"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
