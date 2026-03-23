import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import MobileNav from './MobileNav';
import './AppLayout.css';

export default function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <TopNav />
      <main className="app-main">
        <Outlet />
      </main>
      <MobileNav />
    </div>
  );
}
