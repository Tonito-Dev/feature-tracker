import { useState } from 'react';

const PRIORITY_CONFIG = {
  High:   { class: 'priority-high',   icon: '▲' },
  Medium: { class: 'priority-medium', icon: '●' },
  Low:    { class: 'priority-low',    icon: '▼' },
};

const STATUS_OPTIONS = ['Open', 'In Progress', 'Completed'];

export default function FeatureCard({ feature, onEdit, onDelete, onStatusChange }) {
  const [statusChanging, setStatusChanging] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleStatusChange = async (e) => {
    setStatusChanging(true);
    try {
      await onStatusChange(feature.id, e.target.value);
    } finally {
      setStatusChanging(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return setConfirmDelete(true);
    await onDelete(feature.id);
  };

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  const p = PRIORITY_CONFIG[feature.priority];

  return (
    <div className={`feature-card status-${feature.status.toLowerCase().replace(' ', '-')}`}>
      <div className="card-header">
        <div className="card-meta">
          <span className={`priority-badge ${p.class}`}>
            {p.icon} {feature.priority}
          </span>
          <span className="date">{formatDate(feature.created_at)}</span>
        </div>
        <div className="card-actions">
          <button className="action-btn edit-btn" onClick={() => onEdit(feature)} title="Edit">
            ✎
          </button>
          <button
            className={`action-btn delete-btn ${confirmDelete ? 'confirm' : ''}`}
            onClick={handleDelete}
            onBlur={() => setConfirmDelete(false)}
            title={confirmDelete ? 'Click again to confirm' : 'Delete'}
          >
            {confirmDelete ? '!' : '✕'}
          </button>
        </div>
      </div>

      <h3 className="card-title">{feature.title}</h3>
      <p className="card-description">{feature.description}</p>

      <div className="card-footer">
        <div className="status-control">
          <select
            value={feature.status}
            onChange={handleStatusChange}
            disabled={statusChanging}
            className={`status-select status-${feature.status.toLowerCase().replace(' ', '-')}`}
          >
            {STATUS_OPTIONS.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
