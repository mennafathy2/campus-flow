import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { initials } from '../utils/format';

const LINKS = [
  { to: '/', label: 'Dashboard', icon: '▦', end: true },
  { to: '/courses', label: 'Courses', icon: '📚' },
  { to: '/tasks', label: 'Tasks', icon: '✓' },
  { to: '/profile', label: 'Profile & Settings', icon: '⚙' },
];

export default function Layout() {
  const { profile } = useProfile();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <span className="brand-logo">✓</span>
          <span>Campus Flow</span>
          <button
            type="button"
            className="icon-btn menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            ☰
          </button>
        </div>
        <nav className="nav">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className="nav-link">
              <span className="nav-icon" aria-hidden="true">
                {link.icon}
              </span>
              {link.label}
            </NavLink>
          ))}
        </nav>
        {profile && (
          <NavLink to="/profile" className="sidebar-user">
            <span className="avatar">{initials(profile.name)}</span>
            <span>
              <strong>{profile.name}</strong>
              <small>{profile.major}</small>
            </span>
          </NavLink>
        )}
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
