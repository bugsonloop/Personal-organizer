import { X } from 'lucide-react';
import { useState } from 'react';
import Modal from '../Common/Modal';
import './QuickAddModal.css';

interface QuickAddModalProps {
  onClose: () => void;
  onAdd: (type: string, data: any) => void;
}

export default function QuickAddModal({ onClose, onAdd }: QuickAddModalProps) {
  const [itemType, setItemType] = useState('task');
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;
    
    const data = {
      id: Date.now(),
      title: title.trim(),
      createdAt: new Date().toISOString(),
    };
    
    onAdd(itemType, data);
    onClose();
  };

  return (
    <Modal onClose={onClose}>
      <div className="quick-add-modal">
        <div className="modal-header">
          <h3>Quick Add</h3>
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
                className={`type-option ${itemType === 'task' ? 'active' : ''}`}
                onClick={() => setItemType('task')}
              >
                Task
              </button>
              <button
                type="button"
                className={`type-option ${itemType === 'habit' ? 'active' : ''}`}
                onClick={() => setItemType('habit')}
              >
                Habit
              </button>
              <button
                type="button"
                className={`type-option ${itemType === 'note' ? 'active' : ''}`}
                onClick={() => setItemType('note')}
              >
                Note
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={`Enter ${itemType} title...`}
              autoFocus
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add {itemType}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}