import { Trash2 } from 'lucide-react';
import './NoteItem.css';

interface Note {
  id: number;
  title: string;
  content: string;
  tags: string[];
  updatedAt: string;
}

interface NoteItemProps {
  note: Note;
  isSelected: boolean;
  onSelect: (note: Note) => void;
  onDelete: (id: number) => void;
}

export default function NoteItem({ note, isSelected, onSelect, onDelete }: NoteItemProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div
      className={`note-item ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(note)}
    >
      <div className="note-item-header">
        <div className="note-item-title">{note.title || 'Untitled'}</div>
        <button
          className="icon-button note-delete"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(note.id);
          }}
        >
          <Trash2 size={14} />
        </button>
      </div>
      <div className="note-item-content">
        {note.content.substring(0, 80)}
        {note.content.length > 80 ? '...' : ''}
      </div>
      <div className="note-item-footer">
        <div className="note-tags">
          {note.tags.slice(0, 2).map(tag => (
            <span key={tag} className="note-tag">#{tag}</span>
          ))}
        </div>
        <div className="note-date">{formatDate(note.updatedAt)}</div>
      </div>
    </div>
  );
}
