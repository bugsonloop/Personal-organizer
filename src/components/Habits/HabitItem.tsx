import { Flame } from 'lucide-react';
import './HabitItem.css';

interface Habit {
  id: number;
  name: string;
  streak: number;
  completedToday: boolean;
  weeklyProgress: boolean[];
}

interface HabitItemProps {
  habit: Habit;
  onToggle: (id: number) => void;
}

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function HabitItem({ habit, onToggle }: HabitItemProps) {
  return (
    <div className="habit-item-tracker">
      <div className="habit-main">
        <button
          className={`habit-toggle ${habit.completedToday ? 'completed' : ''}`}
          onClick={() => onToggle(habit.id)}
        >
          {habit.completedToday ? '✓' : ''}
        </button>
        <div className="habit-name">{habit.name}</div>
        <div className="habit-streak">
          <Flame size={16} className={habit.streak > 0 ? 'active' : ''} />
          <span>{habit.streak} days</span>
        </div>
      </div>

      <div className="habit-weekly">
        {habit.weeklyProgress.map((completed, index) => (
          <div key={index} className="week-day">
            <div className="day-label">{days[index]}</div>
            <div className={`day-indicator ${completed ? 'completed' : ''}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
