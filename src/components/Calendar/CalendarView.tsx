import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Card from '../Common/Card';
import CalendarEventModal from './CalendarEventModal';
import './CalendarView.css';

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week'>('month');
  const [events, setEvents] = useState<any[]>([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const getEventKey = (day: number) => {
    const year = currentDate.getFullYear();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
    const dayStr = day.toString().padStart(2, '0');
    return `${year}-${month}-${dayStr}`;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() &&
           currentDate.getMonth() === today.getMonth() &&
           currentDate.getFullYear() === today.getFullYear();
  };

  const handleDayClick = (day: number) => {
    const dateKey = getEventKey(day);
    setSelectedDate(dateKey);
    setShowEventModal(true);
  };

  const handleSaveEvent = (event: any) => {
    setEvents([...events, event]);
  };

  const getEventsForDate = (dateKey: string) => {
    return events.filter(event => event.date === dateKey);
  };

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <h2>Calendar</h2>
        <div className="view-toggle">
          <button
            className={`toggle-button ${view === 'month' ? 'active' : ''}`}
            onClick={() => setView('month')}
          >
            Month
          </button>
          <button
            className={`toggle-button ${view === 'week' ? 'active' : ''}`}
            onClick={() => setView('week')}
          >
            Week
          </button>
        </div>
      </div>

      <Card>
        <div className="calendar-controls">
          <button className="icon-button" onClick={previousMonth}>
            <ChevronLeft size={20} />
          </button>
          <h3>{formatMonthYear(currentDate)}</h3>
          <button className="icon-button" onClick={nextMonth}>
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="calendar-grid">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="calendar-day-header">
              {day}
            </div>
          ))}

          {Array.from({ length: startingDayOfWeek }).map((_, index) => (
            <div key={`empty-${index}`} className="calendar-day empty" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;
            const eventKey = getEventKey(day);
            const dayEvents = getEventsForDate(eventKey);

            return (
              <div
                key={day}
                className={`calendar-day ${isToday(day) ? 'today' : ''} ${dayEvents.length > 0 ? 'has-events' : ''}`}
                onClick={() => handleDayClick(day)}
              >
                <div className="day-number">{day}</div>
                <div className="day-events">
                  {dayEvents.slice(0, 3).map((event, idx) => (
                    <div key={idx} className={`event-dot ${event.type}`} title={event.title} />
                  ))}
                  {dayEvents.length > 3 && (
                    <div className="event-more">+{dayEvents.length - 3}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {events.length > 0 && (
        <Card className="upcoming-events">
          <h4>Upcoming Events</h4>
          <div className="event-list">
            {events
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .slice(0, 5)
              .map(event => (
                <div key={event.id} className="event-item">
                  <div className={`event-type-indicator ${event.type}`} />
                  <div className="event-info">
                    <div className="event-title">{event.title}</div>
                    <div className="event-datetime">
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {event.time}
                      {event.reminder && ' 🔔'}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      )}

      <Card className="calendar-legend">
        <h4>Legend</h4>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-dot task" />
            <span>Tasks</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot note" />
            <span>Notes</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot reminder" />
            <span>Reminders</span>
          </div>
        </div>
        <p className="legend-note">Click any date to add tasks, notes, or reminders</p>
      </Card>

      {showEventModal && (
        <CalendarEventModal
          date={selectedDate}
          onClose={() => setShowEventModal(false)}
          onSave={handleSaveEvent}
        />
      )}
    </div>
  );
}
