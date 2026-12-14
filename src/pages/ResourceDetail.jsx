import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Trash2 } from 'lucide-react';
import useLocalStorage from '../hooks/useLocalStorage';
import { deleteResource, toggleResourceStatus } from '../store/appSlice';
import NotFound from './NotFound';
import './ResourceDetail.css';

const NOTES_KEY = 'linkvalue_notes';

export default function ResourceDetail() {
  const { resourceId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const resource = useSelector((state) =>
    state.app.resources.find((item) => String(item.id) === resourceId)
  );
  const [notes, setNotes] = useLocalStorage(NOTES_KEY, {});
  const notesRef = useRef(null);

  useEffect(() => {
    notesRef.current?.focus();
  }, [resourceId]);

  if (!resource) return <NotFound />;

  const targetUrl = resource.url.startsWith('http') ? resource.url : `https://${resource.url}`;
  const noteValue = notes[resource.id] ?? '';

  return (
    <section className="detail-page" aria-labelledby="detail-title">
      <div className="detail-container">
        <Link to="/dashboard" className="detail-back">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to all resources</span>
        </Link>

        <p className="detail-meta">
          {resource.category}
          {resource.semester ? ` · ${resource.semester}` : ''}
        </p>
        <h1 id="detail-title" className="detail-title">{resource.title}</h1>
        <p className="detail-desc">{resource.description}</p>

        <div className="detail-actions">
          <button
            type="button"
            className="detail-status"
            onClick={() => dispatch(toggleResourceStatus(resource.id))}
          >
            Status: {resource.status}
          </button>
          <a href={targetUrl} target="_blank" rel="noopener noreferrer" className="detail-open">
            Open resource <ExternalLink size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="detail-delete"
            onClick={() => {
              navigate('/dashboard');
              dispatch(deleteResource(resource.id));
            }}
          >
            <Trash2 size={14} aria-hidden="true" /> Delete
          </button>
        </div>

        <div className="detail-notes">
          <label htmlFor="resource-notes">My notes</label>
          <textarea
            id="resource-notes"
            ref={notesRef}
            rows={8}
            value={noteValue}
            onChange={(event) =>
              setNotes((prev) => ({ ...prev, [resource.id]: event.target.value }))
            }
          />
          <p className="detail-hint">Notes save automatically in this browser.</p>
        </div>
      </div>
    </section>
  );
}
