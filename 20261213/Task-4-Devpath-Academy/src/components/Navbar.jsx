import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logoMark from '../assets/icons/logo-mark.svg';
import { NAV_LINKS } from '../data/siteData';
import Button from './Button';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm/80 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={logoMark} alt="DevPath Academy logo" className="h-9 w-9" />
          <span className="font-display text-lg font-bold text-ink">
            DevPath Academy
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-terracotta' : 'text-muted hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Button to="/contact" variant="primary" className="px-5 py-2.5">
            Join the community
          </Button>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-lg border border-border-warm px-3 py-1.5 text-sm font-medium text-ink md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          className="flex flex-col gap-3 border-t border-border-warm bg-cream px-6 py-4 md:hidden"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `py-1.5 text-sm font-medium ${
                  isActive ? 'text-terracotta' : 'text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Button
            to="/contact"
            variant="primary"
            onClick={() => setMenuOpen(false)}
            className="mt-2 w-full"
          >
            Join the community
          </Button>
        </nav>
      )}
    </header>
  );
}
