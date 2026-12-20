import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';

const LINKS = [
  { to: '/', label: 'Dashboard', icon: '▦' },
  { to: '/courses', label: 'Courses', icon: '📚' },
  { to: '/tasks', label: 'Tasks', icon: '✓' },
  { to: '/profile', label: 'Profile & Settings', icon: '⚙' },
];

export default function Layout() {
  const { profile } = useProfile();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <span className="brand-logo">✓</span>
          <span>Campus Flow</span>
          <button type="button" className="icon-btn menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
        </div>
        <nav className="nav">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
        {profile && (
          <NavLink to="/profile" className="sidebar-user" onClick={() => setMenuOpen(false)}>
            <span className="avatar">{profile.name[0]}</span>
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
