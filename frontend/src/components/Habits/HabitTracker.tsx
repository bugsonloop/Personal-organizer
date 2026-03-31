import { useState } from 'react';
import { Plus, TrendingUp } from 'lucide-react';
import Card from '../Common/Card';
import HabitItem from './HabitItem';
import HabitModal from './HabitModal';
import './HabitTracker.css';

export default function HabitTracker() {
  const [habits, setHabits] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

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

  const handleSaveHabit = (newHabit: any) => {
    setHabits([...habits, newHabit]);
    setShowModal(false);
  };

  const completedToday = habits.filter(h => h.completedToday).length;
  const completionRate = habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  return (
    <div className="habit-tracker">
      <div className="habit-header">
        <div>
          <h2>Habit Tracker</h2>
          <p className="habit-subtitle">Build better habits, one day at a time</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={20} />
          New Habit
        </button>
      </div>

      {habits.length > 0 && (
        <div className="habit-stats">
          <Card className="stat-card-compact">
            <div className="stat-icon-compact">
              <TrendingUp size={24} />
            </div>
            <div>
              <div className="stat-label">Today's Progress</div>
              <div className="stat-value">{completedToday}/{habits.length}</div>
            </div>
          </Card>

          <Card className="stat-card-compact">
            <div className="completion-circle" style={{ '--progress': completionRate } as any}>
              <div className="completion-number">{completionRate}%</div>
            </div>
            <div>
              <div className="stat-label">Completion Rate</div>
              <div className="stat-subtitle">This week</div>
            </div>
          </Card>
        </div>
      )}

      <Card>
        <h3>My Habits</h3>
        {habits.length === 0 ? (
          <div className="empty-state">
            <p>No habits tracked yet. Start building positive habits today!</p>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <Plus size={20} />
              Create Your First Habit
            </button>
          </div>
        ) : (
          <div className="habit-list-tracker">
            {habits.map(habit => (
              <HabitItem
                key={habit.id}
                habit={habit}
                onToggle={handleToggleHabit}
              />
            ))}
          </div>
        )}
      </Card>

      {showModal && <HabitModal onClose={() => setShowModal(false)} onSave={handleSaveHabit} />}
    </div>
  );
}