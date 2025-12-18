import { Menu, Bell, User } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

export default function Navbar({ onToggleSidebar, sidebarOpen }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="icon-button" onClick={onToggleSidebar} aria-label="Toggle sidebar">
          <Menu size={24} />
        </button>
        <h1 className="navbar-title">Personal Organizer</h1>
      </div>
      <div className="navbar-right">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>
        <button className="icon-button" aria-label="Profile">
          <User size={20} />
        </button>
      </div>
    </nav>
  );
}
