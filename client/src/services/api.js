const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('sumrun_admin_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

export const api = {
  // Public endpoints
  getCompany: () => request('/company'),
  getServices: () => request('/services'),
  getProjects: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val && val !== 'All') query.set(key, val);
    });
    const qs = query.toString();
    return request(`/projects${qs ? `?${qs}` : ''}`);
  },
  getProjectBySlug: (slug) => request(`/projects/${encodeURIComponent(slug)}`),
  getClientele: (category) => {
    const qs = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    return request(`/clientele${qs}`);
  },
  getGallery: (site) => {
    const qs = site && site !== 'All' ? `?site=${encodeURIComponent(site)}` : '';
    return request(`/gallery${qs}`);
  },
  submitInquiry: (payload) =>
    request('/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),

  // Auth endpoints
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }),
  getMe: () => request('/auth/me'),

  // Admin endpoints
  getAdminOverview: () => request('/admin/overview'),
  updateCompany: (payload) =>
    request('/admin/company', { method: 'PUT', body: JSON.stringify(payload) }),
  createProject: (payload) =>
    request('/admin/projects', { method: 'POST', body: JSON.stringify(payload) }),
  updateProject: (id, payload) =>
    request(`/admin/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProject: (id) => request(`/admin/projects/${id}`, { method: 'DELETE' }),

  createService: (payload) =>
    request('/admin/services', { method: 'POST', body: JSON.stringify(payload) }),
  updateService: (id, payload) =>
    request(`/admin/services/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteService: (id) => request(`/admin/services/${id}`, { method: 'DELETE' }),

  createClient: (payload) =>
    request('/admin/clientele', { method: 'POST', body: JSON.stringify(payload) }),
  updateClient: (id, payload) =>
    request(`/admin/clientele/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteClient: (id) => request(`/admin/clientele/${id}`, { method: 'DELETE' }),

  createGalleryItem: (payload) =>
    request('/admin/gallery', { method: 'POST', body: JSON.stringify(payload) }),
  deleteGalleryItem: (id) => request(`/admin/gallery/${id}`, { method: 'DELETE' }),

  getInquiries: () => request('/admin/inquiries'),
  updateInquiryStatus: (id, status) =>
    request(`/admin/inquiries/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteInquiry: (id) => request(`/admin/inquiries/${id}`, { method: 'DELETE' })
};

