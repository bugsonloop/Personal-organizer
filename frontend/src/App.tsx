import { useState } from 'react';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import TaskManagement from './components/Tasks/TaskManagement';
import HabitTracker from './components/Habits/HabitTracker';
import RoutinePlanner from './components/Routine/RoutinePlanner';
import Notes from './components/Notes/Notes';
import CalendarView from './components/Calendar/CalendarView';
import Focus from './components/Focus/Focus';
import Analytics from './components/Analytics/Analytics';
import './styles/app.css';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'tasks':
        return <TaskManagement />;
      case 'habits':
        return <HabitTracker />;
      case 'routine':
        return <RoutinePlanner />;
      case 'notes':
        return <Notes />;
      case 'calendar':
        return <CalendarView />;
      case 'focus':
        return <Focus />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <div className="nebula-glow"></div>
      <div className="star-dust"></div>
      <Navbar 
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
        sidebarOpen={sidebarOpen}
      />
      <div className="app-container">
        <Sidebar 
          currentView={currentView} 
          onNavigate={setCurrentView}
          isOpen={sidebarOpen}
        />
        <main className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
          {renderView()}
        </main>
      </div>
    </div>
  );
}