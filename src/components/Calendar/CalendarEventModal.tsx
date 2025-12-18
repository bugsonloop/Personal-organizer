import { X } from 'lucide-react';
import { useState } from 'react';
import Modal from '../Common/Modal';
import './CalendarEventModal.css';

interface CalendarEventModalProps {
  date: string;
  onClose: () => void;
  onSave: (event: any) => void;
}

export default function CalendarEventModal({ date, onClose, onSave }: CalendarEventModalProps) {
  const [eventType, setEventType] = useState('task');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    time: '09:00',
    reminder: false,
    reminderTime: '30',
  });

  const formatDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const event = {
      type: eventType,
      date: date,
      title: formData.title,
      description: formData.description,
      time: formData.time,
      reminder: formData.reminder,
      reminderTime: formData.reminderTime,
      id: Date.now(),
    };

    onSave(event);
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <Modal onClose={onClose}>
      <div className="calendar-event-modal">
        <div className="modal-header">
          <div>
            <h3>Add to Calendar</h3>
            <p className="modal-date">{formatDate(date)}</p>
          </div>
          <button className="icon-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Type</label>
            <div className="type-selector">
              <button
                type="button"
                className={`type-option ${eventType === 'task' ? 'active' : ''}`}
                onClick={() => setEventType('task')}
              >
                Task
              </button>
              <button
                type="button"
                className={`type-option ${eventType === 'note' ? 'active' : ''}`}
                onClick={() => setEventType('note')}
              >
                Note
              </button>
              <button
                type="button"
                className={`type-option ${eventType === 'reminder' ? 'active' : ''}`}
                onClick={() => setEventType('reminder')}
              >
                Reminder
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="title">
              {eventType === 'task' ? 'Task Title' : eventType === 'note' ? 'Note Title' : 'Reminder'} *
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder={`Enter ${eventType} title...`}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add details..."
              rows={3}
            />
          </div>

          <div className="form-group">
            <label htmlFor="time">Time</label>
            <input
              id="time"
              name="time"
              type="time"
              value={formData.time}
              onChange={handleChange}
            />
          </div>

          {eventType !== 'note' && (
            <>
              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="reminder"
                    checked={formData.reminder}
                    onChange={handleChange}
                  />
                  <span>Set reminder</span>
                </label>
              </div>

              {formData.reminder && (
                <div className="form-group">
                  <label htmlFor="reminderTime">Remind me</label>
                  <select
                    id="reminderTime"
                    name="reminderTime"
                    value={formData.reminderTime}
                    onChange={handleChange}
                  >
                    <option value="15">15 minutes before</option>
                    <option value="30">30 minutes before</option>
                    <option value="60">1 hour before</option>
                    <option value="1440">1 day before</option>
                  </select>
                </div>
              )}
            </>
          )}

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add to Calendar
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
