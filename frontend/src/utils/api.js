const BASE_URL = '/api/features';

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    const message = data.errors ? data.errors.map(e => e.message).join(', ') : data.message;
    throw new Error(message || 'Something went wrong');
  }
  return data;
}

export const api = {
  getAll: async (status = '') => {
    const url = status ? `${BASE_URL}?status=${encodeURIComponent(status)}` : BASE_URL;
    const res = await fetch(url);
    return handleResponse(res);
  },

  getById: async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`);
    return handleResponse(res);
  },

  create: async (data) => {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  update: async (id, data) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  updateStatus: async (id, status) => {
    const res = await fetch(`${BASE_URL}/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    return handleResponse(res);
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    return handleResponse(res);
  },
};
