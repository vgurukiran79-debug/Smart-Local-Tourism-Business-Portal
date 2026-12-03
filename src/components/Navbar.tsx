import { Menu, User, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/explore', label: 'Explore Places' },
  { to: '/events', label: 'Events' },
  { to: '/food', label: 'Food' },
  { to: '/accommodation', label: 'Accommodation' },
  { to: '/about', label: 'About Us' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser, wishlist } = usePortal();
  const navigate = useNavigate();

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          onClick={closeMobile}
          className="font-display text-lg font-semibold tracking-tight text-[#11382B] whitespace-nowrap shrink-0 sm:text-xl"
        >
          Smart Local Tourism
        </Link>

        {/* Zone 2: Single-line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#11382B] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#11382B]'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Account & Primary Business CTA */}
        <div className="hidden items-center gap-4 lg:flex shrink-0">
          {currentUser ? (
            <Link
              to={currentUser.role === 'Admin' ? '/admin' : '/profile'}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors hover:text-[#11382B] whitespace-nowrap shrink-0"
            >
              <User className="h-4 w-4 text-emerald-700" />
              <span>{currentUser.fullName.split(' ')[0]}</span>
            </Link>
          ) : (
            <Link
              to="/auth"
              className="text-sm font-medium text-zinc-700 transition-colors hover:text-[#11382B] whitespace-nowrap shrink-0"
            >
              Login / Sign Up
            </Link>
          )}

          <button
            type="button"
            onClick={() => navigate('/register-business')}
            className="rounded-lg bg-[#11382B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0c291f] whitespace-nowrap shrink-0"
          >
            List Your Business
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 text-zinc-700 transition-colors hover:bg-stone-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? 'bg-emerald-50 text-[#11382B]' : 'text-zinc-700 hover:bg-stone-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/recommendations"
              onClick={closeMobile}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-emerald-50 text-[#11382B]' : 'text-zinc-700 hover:bg-stone-50'
                }`
              }
            >
              AI Trip Recommendations
            </NavLink>
            <NavLink
              to="/profile"
              onClick={closeMobile}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-emerald-50 text-[#11382B]' : 'text-zinc-700 hover:bg-stone-50'
                }`
              }
            >
              Wishlist & Profile ({wishlist.length})
            </NavLink>
            <NavLink
              to="/admin"
              onClick={closeMobile}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-emerald-50 text-[#11382B]' : 'text-zinc-700 hover:bg-stone-50'
                }`
              }
            >
              Admin Dashboard
            </NavLink>
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-stone-100 pt-4">
            <Link
              to={currentUser ? '/profile' : '/auth'}
              onClick={closeMobile}
              className="rounded-lg border border-stone-300 px-4 py-2.5 text-center text-sm font-semibold text-zinc-800"
            >
              {currentUser ? `Signed in as ${currentUser.fullName}` : 'Login / Sign Up'}
            </Link>
            <Link
              to="/register-business"
              onClick={closeMobile}
              className="rounded-lg bg-[#11382B] px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              List Your Business
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
