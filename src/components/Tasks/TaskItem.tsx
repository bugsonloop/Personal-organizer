import { Check, Calendar, Repeat, Edit2, Trash2 } from 'lucide-react';
import './TaskItem.css';

interface Task {
  id: number;
  title: string;
  description: string;
  priority: string;
  dueDate: string;
  completed: boolean;
  recurring: boolean;
}

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
}

export default function TaskItem({ task, onToggleComplete, onDelete, onEdit }: TaskItemProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className={`task-item-card ${task.completed ? 'completed' : ''}`}>
      <button 
        className={`task-checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggleComplete(task.id)}
      >
        {task.completed && <Check size={16} />}
      </button>

      <div className="task-content">
        <div className="task-title">{task.title}</div>
        <div className="task-description">{task.description}</div>
        <div className="task-meta">
          <span className={`priority-tag ${task.priority}`}>{task.priority}</span>
          <div className="task-badges">
            <span className="task-badge">
              <Calendar size={14} />
              {formatDate(task.dueDate)}
            </span>
            {task.recurring && (
              <span className="task-badge">
                <Repeat size={14} />
                Recurring
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="task-actions">
        <button className="icon-button" onClick={() => onEdit(task)}>
          <Edit2 size={16} />
        </button>
        <button className="icon-button danger" onClick={() => onDelete(task.id)}>
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
