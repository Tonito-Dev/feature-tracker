import { useState } from 'react';
import { useFeatures } from './hooks/useFeatures';
import FeatureCard from './components/FeatureCard';
import FeatureModal from './components/FeatureModal';
import './App.css';

const FILTERS = ['All', 'Open', 'In Progress', 'Completed'];

export default function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [toast, setToast] = useState(null);

  const statusFilter = activeFilter === 'All' ? '' : activeFilter;
  const { allFeatures, features, loading, error, createFeature, updateFeature, updateStatus, deleteFeature } = useFeatures(statusFilter);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async (formData) => {
    if (editTarget) {
      await updateFeature(editTarget.id, formData);
      showToast('Feature updated successfully');
    } else {
      await createFeature(formData);
      showToast('Feature request created!');
    }
  };

  const handleEdit = (feature) => {
    setEditTarget(feature);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    await deleteFeature(id);
    showToast('Feature request deleted', 'info');
  };

  const handleStatusChange = async (id, status) => {
    await updateStatus(id, status);
    showToast(`Status updated to "${status}"`);
  };

  const openCreate = () => {
    setEditTarget(null);
    setModalOpen(true);
  };

  const counts = {
    All: allFeatures.length,
    Open: allFeatures.filter(f => f.status === 'Open').length,
    'In Progress': allFeatures.filter(f => f.status === 'In Progress').length,
    Completed: allFeatures.filter(f => f.status === 'Completed').length,
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-brand">
            <div className="logo">⚡</div>
            <div>
              <h1>Feature Tracker</h1>
              <p className="subtitle">Manage and prioritize your feature requests</p>
            </div>
          </div>
          <button className="btn-primary new-btn" onClick={openCreate}>
            + New Request
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="filter-bar">
          {FILTERS.map(filter => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
              <span className="filter-count">{counts[filter] ?? features.length}</span>
            </button>
          ))}
        </div>

        {error && (
          <div className="error-banner">
            ⚠ {error}
          </div>
        )}

        {loading ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading feature requests...</p>
          </div>
        ) : features.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No feature requests yet</h3>
            <p>{activeFilter !== 'All' ? `No requests with status "${activeFilter}"` : 'Get started by creating your first feature request'}</p>
            {activeFilter === 'All' && (
              <button className="btn-primary" onClick={openCreate}>Create your first request</button>
            )}
          </div>
        ) : (
          <div className="features-grid">
            {features.map(feature => (
              <FeatureCard
                key={feature.id}
                feature={feature}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>

      {modalOpen && (
        <FeatureModal
          feature={editTarget}
          onSave={handleSave}
          onClose={() => { setModalOpen(false); setEditTarget(null); }}
        />
      )}

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === 'success' ? '✓' : 'ℹ'} {toast.message}
        </div>
      )}
    </div>
  );
}
