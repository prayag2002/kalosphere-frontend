import { NavLink } from 'react-router-dom';
import {
  Home,
  Compass,
  PlusSquare,
  User,
  Settings,
  Sparkles,
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { to: '/home', icon: Home, label: 'Home' },
  { to: '/explore', icon: Compass, label: 'Explore' },
  { to: '/upload', icon: PlusSquare, label: 'Create' },
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Sparkles size={28} className="sidebar-logo-icon" />
        <span className="sidebar-logo-text">Kalosphere</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p className="sidebar-footer-text">Quality speaks louder</p>
      </div>
    </aside>
  );
}
