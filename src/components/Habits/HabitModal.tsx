import { X } from 'lucide-react';
import { useState } from 'react';
import Modal from '../Common/Modal';

interface HabitModalProps {
  onClose: () => void;
  onSave: (habit: any) => void;
}

export default function HabitModal({ onClose, onSave }: HabitModalProps) {
  const [habitName, setHabitName] = useState('');
  const [frequency, setFrequency] = useState('daily');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!habitName.trim()) return;
    
    const habitData = {
      id: Date.now(),
      name: habitName.trim(),
      frequency: frequency,
      completedToday: false,
      streak: 0,
      weeklyProgress: [false, false, false, false, false, false, false],
    };
    
    onSave(habitData);
    onClose();
  };

  return (
    <Modal onClose={onClose}>
      <div className="quick-add-modal">
        <div className="modal-header">
          <h3>New Habit</h3>
          <button className="icon-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="habitName">Habit Name *</label>
            <input
              id="habitName"
              type="text"
              value={habitName}
              onChange={(e) => setHabitName(e.target.value)}
              placeholder="e.g., Drink 8 glasses of water"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="frequency">Frequency</label>
            <select id="frequency" value={frequency} onChange={(e) => setFrequency(e.target.value)}>
              <option value="daily">Daily</option>
              <option value="weekdays">Weekdays only</option>
              <option value="weekends">Weekends only</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Habit
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}