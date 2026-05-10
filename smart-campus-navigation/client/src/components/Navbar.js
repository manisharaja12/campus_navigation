import React, { useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/map', label: 'Map' },
  { to: '/directions', label: 'Directions' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const location = useLocation();

  useEffect(() => {
    // no-op; keeps hook structure simple for future transitions
  }, [location.pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-[1200] border-b border-emerald-800 bg-emerald-900 shadow-md">
      <nav
        className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link to="/" className="text-lg font-semibold tracking-wide text-white transition hover:text-emerald-200">
          Campus Navigator
        </Link>

        <ul id="primary-nav" className="flex flex-wrap items-center gap-1 sm:gap-2">
          {navItems.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-emerald-700 text-white'
                      : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
