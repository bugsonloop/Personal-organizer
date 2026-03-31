import { useState } from 'react';
import { X, Save, Tag } from 'lucide-react';
import Card from '../Common/Card';
import './NoteEditor.css';

interface Note {
  id: number | null;
  title: string;
  content: string;
  tags: string[];
  updatedAt: string;
}

interface NoteEditorProps {
  note: Note;
  onClose: () => void;
  onSave: (note: Note) => void;
}

export default function NoteEditor({ note, onClose, onSave }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [tags, setTags] = useState(note.tags.join(', '));

  const handleSave = () => {
    const updatedNote = {
      ...note,
      title: title,
      content: content,
      tags: tags.split(',').map(t => t.trim()).filter(t => t),
      updatedAt: new Date().toISOString().split('T')[0],
    };
    
    onSave(updatedNote);
    onClose();
  };

  return (
    <Card className="note-editor">
      <div className="note-editor-header">
        <input
          type="text"
          className="note-title-input"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div className="note-editor-actions">
          <button className="btn btn-primary" onClick={handleSave}>
            <Save size={18} />
            Save
          </button>
          <button className="icon-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="note-tags-input">
        <Tag size={16} />
        <input
          type="text"
          placeholder="Tags (comma separated)..."
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
      </div>

      <textarea
        className="note-content-input"
        placeholder="Start writing..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
    </Card>
  );
}