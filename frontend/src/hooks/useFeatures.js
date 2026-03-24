import { useState, useEffect, useCallback } from 'react';
import { api } from '../utils/api';

export function useFeatures(statusFilter) {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFeatures = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getAll(statusFilter);
      setFeatures(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchFeatures();
  }, [fetchFeatures]);

  const createFeature = async (formData) => {
    const data = await api.create(formData);
    await fetchFeatures();
    return data;
  };

  const updateFeature = async (id, formData) => {
    const data = await api.update(id, formData);
    await fetchFeatures();
    return data;
  };

  const updateStatus = async (id, status) => {
    const data = await api.updateStatus(id, status);
    setFeatures(prev => prev.map(f => f.id === id ? data.data : f));
    return data;
  };

  const deleteFeature = async (id) => {
    await api.delete(id);
    setFeatures(prev => prev.filter(f => f.id !== id));
  };

  return {
    features,
    loading,
    error,
    refetch: fetchFeatures,
    createFeature,
    updateFeature,
    updateStatus,
    deleteFeature,
  };
}
