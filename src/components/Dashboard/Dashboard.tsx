import { Plus, CheckCircle2, Target, Clock, TrendingUp, Zap, Calendar, Star, Flame, Trophy, BookOpen, Crown } from 'lucide-react';
import { useState } from 'react';
import Card from '../Common/Card';
import ProgressBar from '../Common/ProgressBar';
import QuickAddModal from './QuickAddModal';
import './Dashboard.css';
import heroBanner from 'figma:asset/28a65aa6f879a2671357dd79c299512c6c73d625.png';

export default function Dashboard() {
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [tasks, setTasks] = useState<any[]>([]);
  const [habits, setHabits] = useState<any[]>([]);
  const [notes, setNotes] = useState<any[]>([]);
  const [heroText, setHeroText] = useState('Focus Bitch. FOCUS.');
  const [isEditingHero, setIsEditingHero] = useState(false);

  // Empty state for new users
  const todaysTasks = tasks;
  const todaysHabits = habits;
  const upcomingRoutines: any[] = [];

  const completedTasks = todaysTasks.filter(t => t.completed).length;
  const totalTasks = todaysTasks.length;
  const completedHabits = todaysHabits.filter(h => h.completedToday).length;
  const totalHabits = todaysHabits.length;

  const handleQuickAdd = (type: string, data: any) => {
    if (type === 'task') {
      setTasks([...tasks, { ...data, completed: false, priority: 'medium' }]);
    } else if (type === 'habit') {
      setHabits([...habits, { ...data, completedToday: false, streak: 0, weeklyProgress: [false, false, false, false, false, false, false] }]);
    } else if (type === 'note') {
      setNotes([...notes, { ...data, content: '', tags: [], updatedAt: new Date().toISOString().split('T')[0] }]);
    }
  };

  const handleToggleTask = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleToggleHabit = (id: number) => {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const newCompletedToday = !habit.completedToday;
        return {
          ...habit,
          completedToday: newCompletedToday,
          streak: newCompletedToday ? habit.streak + 1 : Math.max(0, habit.streak - 1)
        };
      }
      return habit;
    }));
  };

  const handleHeroTextSave = () => {
    setIsEditingHero(false);
  };

  const currentDate = new Date();
  const currentHour = currentDate.getHours();
  const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 18 ? 'Good Afternoon' : 'Good Evening';

  const motivationalQuotes = [
    "The secret of getting ahead is getting started.",
    "Small daily improvements lead to stunning results.",
    "Your future is created by what you do today.",
    "Focus on progress, not perfection.",
    "Every accomplishment starts with the decision to try."
  ];
  
  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

  return (
    <div className="dashboard">
      {/* Hero Banner */}
      <div className="hero-banner">
        <img src={heroBanner} alt="Hero" className="hero-image" />
        <div className="hero-overlay">
          {isEditingHero ? (
            <div className="hero-edit">
              <input 
                type="text" 
                value={heroText} 
                onChange={(e) => setHeroText(e.target.value)}
                className="hero-input"
                autoFocus
              />
              <button onClick={handleHeroTextSave} className="btn btn-primary">Save</button>
            </div>
          ) : (
            <h1 className="hero-text text-[16px]" onClick={() => setIsEditingHero(true)}>
              {heroText}
            </h1>
          )}
          <p className="hero-greeting">Discipline is the key girl.</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="stats-grid">
        <Card className="stat-card glow-card">
          <div className="stat-icon-wrapper tasks-gradient">
            <CheckCircle2 size={28} strokeWidth={2.5} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Tasks Today</div>
            <div className="stat-value">{totalTasks === 0 ? '0' : `${completedTasks}/${totalTasks}`}</div>
            {totalTasks > 0 && (
              <ProgressBar progress={(completedTasks / totalTasks) * 100} color="#B51A28" />
            )}
          </div>
        </Card>

        <Card className="stat-card glow-card">
          <div className="stat-icon-wrapper habits-gradient">
            <Flame size={28} strokeWidth={2.5} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Habit Streak</div>
            <div className="stat-value">{totalHabits === 0 ? '0' : `${completedHabits}/${totalHabits}`}</div>
            {totalHabits > 0 && (
              <ProgressBar progress={(completedHabits / totalHabits) * 100} color="#FFA586" />
            )}
          </div>
        </Card>

        <Card className="stat-card glow-card">
          <div className="stat-icon-wrapper routines-gradient">
            <Clock size={28} strokeWidth={2.5} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Next Routine</div>
            <div className="stat-value">{upcomingRoutines.length > 0 ? upcomingRoutines[0]?.time : '--:--'}</div>
          </div>
        </Card>

        <Card className="stat-card glow-card">
          <div className="stat-icon-wrapper productivity-gradient">
            <Trophy size={28} strokeWidth={2.5} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Achievements</div>
            <div className="stat-value">{completedTasks + completedHabits}</div>
          </div>
        </Card>
      </div>

      {/* Motivational Quote */}
      <Card className="motivation-card">
        <div className="motivation-icon bg-[rgba(0,0,0,0)]">
          <Crown size={24} />
        </div>
        <div className="motivation-content">
          <p className="motivation-quote">"{randomQuote}"</p>
        </div>
      </Card>

      {/* Main Content Grid */}
      <div className="dashboard-content">
        {/* Left Column - Tasks & Habits */}
        <div className="content-column">
          {/* Today's Tasks - Compact List */}
          <Card className="compact-section">
            <div className="section-header">
              <div className="header-icon tasks-icon">
                <CheckCircle2 size={20} />
              </div>
              <h3>Today's Tasks</h3>
              <button className="icon-btn" onClick={() => setShowQuickAdd(true)}>
                <Plus size={18} />
              </button>
            </div>
            {todaysTasks.length === 0 ? (
              <div className="empty-state-compact">
                <p>No tasks yet. Start your day strong! 💪</p>
              </div>
            ) : (
              <ul className="compact-list">
                {todaysTasks.slice(0, 5).map(task => (
                  <li key={task.id} className="compact-list-item">
                    <input 
                      type="checkbox" 
                      checked={task.completed} 
                      onChange={() => handleToggleTask(task.id)}
                    />
                    <span className={task.completed ? 'completed' : ''}>{task.title}</span>
                    <span className={`mini-badge ${task.priority}`}></span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          {/* Today's Habits - Compact List */}
          <Card className="compact-section">
            <div className="section-header">
              <div className="header-icon habits-icon">
                <Flame size={20} />
              </div>
              <h3>Today's Habits</h3>
              <button className="icon-btn" onClick={() => setShowQuickAdd(true)}>
                <Plus size={18} />
              </button>
            </div>
            {todaysHabits.length === 0 ? (
              <div className="empty-state-compact">
                <p>Build new habits today! 🎯</p>
              </div>
            ) : (
              <ul className="compact-list">
                {todaysHabits.slice(0, 5).map(habit => (
                  <li key={habit.id} className="compact-list-item">
                    <input 
                      type="checkbox" 
                      checked={habit.completedToday} 
                      onChange={() => handleToggleHabit(habit.id)}
                    />
                    <span>{habit.title}</span>
                    <div className="streak-badge">
                      <Star size={14} />
                      <span>{habit.streak}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        {/* Right Column - Routines & Quick Notes */}
        <div className="content-column">
          {/* Upcoming Routines - Compact List */}
          <Card className="compact-section">
            <div className="section-header">
              <div className="header-icon routines-icon">
                <Clock size={20} />
              </div>
              <h3>Upcoming Routines</h3>
            </div>
            {upcomingRoutines.length === 0 ? (
              <div className="empty-state-compact">
                <p>No routines scheduled. Plan your day! ⏰</p>
              </div>
            ) : (
              <ul className="compact-list routine-list">
                {upcomingRoutines.slice(0, 5).map(routine => (
                  <li key={routine.id} className="compact-list-item routine-item-compact">
                    <div className="routine-time-badge">{routine.time}</div>
                    <span>{routine.title}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          {/* Quick Notes */}
          <Card className="compact-section">
            <div className="section-header">
              <div className="header-icon notes-icon">
                <BookOpen size={20} />
              </div>
              <h3>Quick Notes</h3>
              <button className="icon-btn" onClick={() => setShowQuickAdd(true)}>
                <Plus size={18} />
              </button>
            </div>
            {notes.length === 0 ? (
              <div className="empty-state-compact">
                <p>Capture your thoughts here! ✨</p>
              </div>
            ) : (
              <ul className="compact-list notes-list">
                {notes.slice(0, 3).map(note => (
                  <li key={note.id} className="compact-list-item note-item-compact">
                    <span>{note.title}</span>
                    <span className="note-date">{note.updatedAt}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions-section">
        <h3 className="section-title">Quick Actions</h3>
        <div className="quick-actions-grid">
          <Card className="action-card action-focus">
            <div className="action-icon-glow">
              <Zap size={32} strokeWidth={2} />
            </div>
            <h4>Focus Mode</h4>
            <p>Start 25-min session</p>
          </Card>
          
          <Card className="action-card action-plan">
            <div className="action-icon-glow">
              <Calendar size={32} strokeWidth={2} />
            </div>
            <h4>Plan Week</h4>
            <p>Set weekly routine</p>
          </Card>
          
          <Card className="action-card action-track">
            <div className="action-icon-glow">
              <Target size={32} strokeWidth={2} />
            </div>
            <h4>Track Habit</h4>
            <p>Build consistency</p>
          </Card>

          <Card className="action-card action-analytics">
            <div className="action-icon-glow">
              <TrendingUp size={32} strokeWidth={2} />
            </div>
            <h4>View Analytics</h4>
            <p>Track your progress</p>
          </Card>
        </div>
      </div>

      {showQuickAdd && <QuickAddModal onClose={() => setShowQuickAdd(false)} onAdd={handleQuickAdd} />}
    </div>
  );
}