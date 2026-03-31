import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import Card from '../Common/Card';
import NoteItem from './NoteItem';
import NoteEditor from './NoteEditor';
import './Notes.css';

export default function Notes() {
  const [notes, setNotes] = useState<any[]>([]);
  const [selectedNote, setSelectedNote] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');

  const allTags = Array.from(new Set(notes.flatMap(note => note.tags)));

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === 'all' || note.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const handleNewNote = () => {
    const newNote = {
      id: Date.now(),
      title: '',
      content: '',
      tags: [],
      updatedAt: new Date().toISOString().split('T')[0]
    };
    setNotes([newNote, ...notes]);
    setSelectedNote(newNote);
  };

  const handleDeleteNote = (id: number) => {
    setNotes(notes.filter(note => note.id !== id));
    if (selectedNote?.id === id) {
      setSelectedNote(null);
    }
  };

  const handleSaveNote = (updatedNote: any) => {
    setNotes(notes.map(note => note.id === updatedNote.id ? updatedNote : note));
  };

  return (
    <div className="notes-container">
      <div className="notes-sidebar">
        <div className="notes-header">
          <h2>Notes</h2>
          <button className="btn btn-primary" onClick={handleNewNote}>
            <Plus size={20} />
          </button>
        </div>

        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {allTags.length > 0 && (
          <div className="tag-filter">
            <button
              className={`tag-button ${selectedTag === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedTag('all')}
            >
              All Notes
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                className={`tag-button ${selectedTag === tag ? 'active' : ''}`}
                onClick={() => setSelectedTag(tag)}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}

        <div className="notes-list">
          {filteredNotes.map(note => (
            <NoteItem
              key={note.id}
              note={note}
              isSelected={selectedNote?.id === note.id}
              onSelect={setSelectedNote}
              onDelete={handleDeleteNote}
            />
          ))}
          {filteredNotes.length === 0 && notes.length === 0 && (
            <div className="empty-state">
              <p>No notes yet. Click the + button to create your first note!</p>
            </div>
          )}
          {filteredNotes.length === 0 && notes.length > 0 && (
            <div className="empty-state">
              <p>No notes found</p>
            </div>
          )}
        </div>
      </div>

      <div className="notes-main">
        {selectedNote ? (
          <NoteEditor
            note={selectedNote}
            onClose={() => setSelectedNote(null)}
            onSave={handleSaveNote}
          />
        ) : (
          <Card className="notes-empty">
            <div>
              <h3>Select a note to view</h3>
              <p>Choose a note from the sidebar or create a new one</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}