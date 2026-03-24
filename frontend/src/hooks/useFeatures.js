import { useState, useEffect, useCallback, useMemo } from 'react';
import { api } from '../utils/api';

export function useFeatures(statusFilter) {
  const [allFeatures, setAllFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFeatures = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getAll();
      setAllFeatures(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const features = useMemo(() => {
    if (!statusFilter) return allFeatures;
    return allFeatures.filter(f => f.status === statusFilter);
  }, [allFeatures, statusFilter]);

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
    setAllFeatures(prev => prev.map(f => f.id === id ? data.data : f));
    return data;
  };

  const deleteFeature = async (id) => {
    await api.delete(id);
    setAllFeatures(prev => prev.filter(f => f.id !== id));
  };

  return {
    allFeatures,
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
