import { useState } from 'react';
import { Plus, Copy, Trash2 } from 'lucide-react';
import Card from '../Common/Card';
import './RoutinePlanner.css';

const timeSlots = [
  '05:00', '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00',
  '21:00', '22:00', '23:00'
];

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const weekendDays = ['Saturday', 'Sunday'];

interface RoutineCell {
  time: string;
  day: string;
  activity: string;
}

export default function RoutinePlanner() {
  const [routines, setRoutines] = useState<RoutineCell[]>([]);
  const [editingCell, setEditingCell] = useState<{time: string, day: string} | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [activeTemplate, setActiveTemplate] = useState<'weekday' | 'weekend' | null>(null);

  const getRoutineForCell = (time: string, day: string) => {
    return routines.find(r => r.time === time && r.day === day);
  };

  const handleCellClick = (time: string, day: string) => {
    const existing = getRoutineForCell(time, day);
    setEditingCell({ time, day });
    setInputValue(existing?.activity || '');
  };

  const handleSaveCell = () => {
    if (!editingCell) return;

    const filtered = routines.filter(
      r => !(r.time === editingCell.time && r.day === editingCell.day)
    );

    if (inputValue.trim()) {
      setRoutines([...filtered, {
        time: editingCell.time,
        day: editingCell.day,
        activity: inputValue.trim()
      }]);
    } else {
      setRoutines(filtered);
    }

    setEditingCell(null);
    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveCell();
    } else if (e.key === 'Escape') {
      setEditingCell(null);
      setInputValue('');
    }
  };

  const applyWeekdayTemplate = () => {
    setActiveTemplate('weekday');
  };

  const applyWeekendTemplate = () => {
    setActiveTemplate('weekend');
  };

  const copyTemplate = (sourceDay: string, targetDays: string[]) => {
    const sourceRoutines = routines.filter(r => r.day === sourceDay);
    const otherRoutines = routines.filter(r => !targetDays.includes(r.day) && r.day !== sourceDay);
    
    const copiedRoutines = targetDays.flatMap(targetDay => 
      sourceRoutines.map(r => ({
        time: r.time,
        day: targetDay,
        activity: r.activity
      }))
    );

    setRoutines([...otherRoutines, ...sourceRoutines, ...copiedRoutines]);
  };

  const applyToAllWeekdays = (sourceDay: string) => {
    const otherWeekdays = weekdays.filter(d => d !== sourceDay);
    copyTemplate(sourceDay, otherWeekdays);
  };

  const applyToAllWeekend = (sourceDay: string) => {
    const otherWeekendDay = weekendDays.filter(d => d !== sourceDay);
    copyTemplate(sourceDay, otherWeekendDay);
  };

  const clearDay = (day: string) => {
    setRoutines(routines.filter(r => r.day !== day));
  };

  const renderDayColumn = (day: string, isWeekday: boolean) => {
    return (
      <div key={day} className="day-column-container">
        <div className="day-header-container">
          <div className="day-header-title">{day.substring(0, 3)}</div>
          <div className="day-actions">
            {isWeekday ? (
              <button
                className="template-btn"
                onClick={() => applyToAllWeekdays(day)}
                title="Apply to all weekdays"
              >
                <Copy size={12} />
              </button>
            ) : (
              <button
                className="template-btn"
                onClick={() => applyToAllWeekend(day)}
                title="Apply to weekend"
              >
                <Copy size={12} />
              </button>
            )}
            <button
              className="clear-btn"
              onClick={() => clearDay(day)}
              title="Clear day"
            >
              <Trash2 size={12} />
            </button>
          </div>
        </div>
        {timeSlots.map(time => {
          const routine = getRoutineForCell(time, day);
          const isEditing = editingCell?.time === time && editingCell?.day === day;

          return (
            <div
              key={`${time}-${day}`}
              className={`routine-cell ${routine ? 'has-routine' : ''} ${isEditing ? 'editing' : ''}`}
              onClick={() => !isEditing && handleCellClick(time, day)}
            >
              {isEditing ? (
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  onBlur={handleSaveCell}
                  autoFocus
                  placeholder="Activity..."
                  className="cell-input"
                />
              ) : (
                <div className="cell-content">
                  {routine ? (
                    <span className="routine-text">{routine.activity}</span>
                  ) : (
                    <span className="cell-placeholder">+</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="routine-planner">
      <div className="routine-header">
        <div>
          <h2>Routine Planner</h2>
          <p className="routine-subtitle">Click any cell to add activity • Use copy button to apply to multiple days</p>
        </div>
      </div>

      <Card className="routine-table-card">
        <div className="routine-instructions">
          <p><strong>💡 Tip:</strong> Click <Copy size={14} /> to copy a day's routine to all weekdays or weekend days</p>
        </div>

        <div className="routine-table-wrapper">
          <div className="routine-table">
            {/* Time column */}
            <div className="time-column">
              <div className="time-header">Time</div>
              {timeSlots.map(time => (
                <div key={time} className="time-cell">
                  {time}
                </div>
              ))}
            </div>

            {/* Weekday columns */}
            <div className="days-section">
              <div className="section-label">Weekdays</div>
              <div className="days-grid weekdays-grid">
                {weekdays.map(day => renderDayColumn(day, true))}
              </div>
            </div>

            {/* Weekend columns */}
            <div className="days-section">
              <div className="section-label">Weekend</div>
              <div className="days-grid weekend-grid">
                {weekendDays.map(day => renderDayColumn(day, false))}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
