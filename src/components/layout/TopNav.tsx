import { useNavigate } from 'react-router-dom';
import { Search, Bell, LogOut, Moon, Sun, Sparkles } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useThemeStore } from '@/stores/themeStore';
import Avatar from '@/components/ui/Avatar';
import './TopNav.css';

export default function TopNav() {
  const { user, logout } = useAuthStore();
  const { theme, toggle } = useThemeStore();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="topnav">
      {/* Mobile logo */}
      <div className="topnav-mobile-logo">
        <Sparkles size={22} />
        <span>Kalosphere</span>
      </div>

      <div className="topnav-search">
        <Search size={18} className="topnav-search-icon" />
        <input
          type="text"
          placeholder="Search Kalosphere..."
          className="topnav-search-input"
          disabled
        />
      </div>

      <div className="topnav-actions">
        <button
          className="topnav-icon-btn"
          onClick={toggle}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="topnav-icon-btn" aria-label="Notifications" disabled>
          <Bell size={20} />
        </button>

        <div className="topnav-user-menu" ref={menuRef}>
          <button
            className="topnav-avatar-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Avatar
              name={user?.username || '?'}
              size="sm"
            />
          </button>

          {menuOpen && (
            <div className="topnav-dropdown">
              <div className="topnav-dropdown-header">
                <strong>{user?.username}</strong>
                <span>{user?.email}</span>
              </div>
              <div className="topnav-dropdown-divider" />
              <button
                className="topnav-dropdown-item"
                onClick={() => { navigate('/profile'); setMenuOpen(false); }}
              >
                Profile
              </button>
              <button
                className="topnav-dropdown-item"
                onClick={() => { navigate('/settings'); setMenuOpen(false); }}
              >
                Settings
              </button>
              <div className="topnav-dropdown-divider" />
              <button
                className="topnav-dropdown-item topnav-dropdown-danger"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
