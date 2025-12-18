import { 
  LayoutDashboard, 
  CheckSquare, 
  Target, 
  Clock, 
  FileText, 
  Calendar, 
  Focus, 
  BarChart3 
} from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  isOpen: boolean;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  { id: 'habits', label: 'Habits', icon: Target },
  { id: 'routine', label: 'Routine', icon: Clock },
  { id: 'notes', label: 'Notes', icon: FileText },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'focus', label: 'Focus', icon: Focus },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export default function Sidebar({ currentView, onNavigate, isOpen }: SidebarProps) {
  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`sidebar-item ${currentView === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
      {isOpen && <div className="sidebar-overlay" onClick={() => {}} />}
    </>
  );
}
