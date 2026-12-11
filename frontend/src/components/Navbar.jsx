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
    `inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-50 text-indigo-700'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Ticket className="h-5 w-5" />
          </span>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900">EventPass</span>
            <span className="ml-2 hidden rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 sm:inline-block">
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

            <div className="hidden items-center gap-2 border-l border-slate-200 pl-4 sm:flex">
              <div className="text-right">
                <p className="text-xs font-semibold text-slate-900">{user.name}</p>
                <p className="text-[11px] uppercase tracking-wider text-indigo-600">{user.role}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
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
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
