import React, { useState } from 'react';
import './AddResourceModal.css';
import { X, Plus } from 'lucide-react';

const CATEGORIES = ['Core CS', 'AI/ML', 'Web Dev', 'Academics'];
const SEMESTERS = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7'
];

// Controlled modal form for creating and saving a new CS study resource.
export default function AddResourceModal({ isOpen, onClose, onAddResource }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Core CS');
  const [semester, setSemester] = useState('Semester 1');
  const [url, setUrl] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [status, setStatus] = useState('To Read');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory('Core CS');
    setSemester('Semester 1');
    setUrl('');
    setTagsInput('');
    setStatus('To Read');
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Validate required fields before building the resource object.
    if (!title.trim() || !url.trim()) {
      setError('Please provide both a Title and a URL.');
      return;
    }

    // Turn comma, space, or # separated input (e.g. "React, Hooks") into a clean tag array.
    const parsedTags = tagsInput
      .split(/[,#\s]+/)
      .map((tag) => tag.trim())
      .filter(Boolean);

    const newResource = {
      id: `res-${Date.now()}`,
      title: title.trim(),
      description: description.trim() || 'Custom computer science study resource.',
      url: url.trim(),
      category,
      semester,
      tags: parsedTags.length > 0 ? parsedTags : ['Study', category],
      status
    };

    onAddResource(newResource);
    resetForm();
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New CS Resource</h2>
          <button type="button" className="close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="modal-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="res-title">Resource Title *</label>
            <input
              id="res-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="res-url">Resource URL *</label>
            <input
              id="res-url"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label htmlFor="res-category">Category</label>
              <select id="res-category" value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group flex-1">
              <label htmlFor="res-period">Study period</label>
              <select id="res-period" value={semester} onChange={(e) => setSemester(e.target.value)}>
                {SEMESTERS.map((sem) => (
                  <option key={sem} value={sem}>{sem}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="res-status">Initial Status</label>
            <select id="res-status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="To Read">● To Read</option>
              <option value="In Progress">● In Progress</option>
              <option value="Mastered">● Mastered</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="res-tags">Tags (separated by space or comma)</label>
            <input
              id="res-tags"
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="res-desc">Short Description</label>
            <textarea
              id="res-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="save-btn">
              <Plus size={16} />
              <span>Save Resource</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
