import { NavLink } from 'react-router-dom';
import { Home, Compass, PlusSquare, User } from 'lucide-react';
import './MobileNav.css';

const mobileItems = [
  { to: '/home', icon: Home, label: 'Home' },
  { to: '/explore', icon: Compass, label: 'Explore' },
  { to: '/upload', icon: PlusSquare, label: 'Create' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export default function MobileNav() {
  return (
    <nav className="mobile-nav">
      {mobileItems.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `mobile-nav-link ${isActive ? 'mobile-nav-active' : ''}`
          }
        >
          <Icon size={22} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
