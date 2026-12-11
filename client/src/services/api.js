import {
  fallbackCompany,
  fallbackServices,
  fallbackProjects,
  fallbackClientele,
  fallbackGallery
} from '../data/fallbackData.js';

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

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const error = new Error('Backend API is not connected in this frontend-only deployment.');
    error.status = response.status;
    error.isStaticFallback = true;
    throw error;
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

async function withFallback(fetcher, fallbackFn) {
  try {
    return await fetcher();
  } catch {
    return fallbackFn();
  }
}

export const api = {
  // Public endpoints (seamlessly fall back to embedded PDF dataset if backend API is not connected)
  getCompany: () => withFallback(() => request('/company'), () => fallbackCompany),

  getServices: () => withFallback(() => request('/services'), () => fallbackServices),

  getProjects: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val && val !== 'All') query.set(key, val);
    });
    const qs = query.toString();
    return withFallback(
      () => request(`/projects${qs ? `?${qs}` : ''}`),
      () => {
        let items = [...fallbackProjects];
        if (params.status && params.status !== 'All') {
          items = items.filter((p) => p.status === params.status);
        }
        if (params.state && params.state !== 'All') {
          items = items.filter((p) => p.state === params.state);
        }
        if (params.search && params.search.trim()) {
          const needle = params.search.trim().toLowerCase();
          items = items.filter(
            (p) =>
              p.title.toLowerCase().includes(needle) ||
              p.location.toLowerCase().includes(needle) ||
              p.state.toLowerCase().includes(needle) ||
              p.sector.toLowerCase().includes(needle) ||
              p.workPackages.some((w) => w.toLowerCase().includes(needle))
          );
        }
        return items;
      }
    );
  },

  getProjectBySlug: (slug) =>
    withFallback(
      () => request(`/projects/${encodeURIComponent(slug)}`),
      () => {
        const match = fallbackProjects.find((p) => p.slug === slug);
        if (!match) throw new Error('Project not found');
        return match;
      }
    ),

  getClientele: (category) => {
    const qs = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    return withFallback(
      () => request(`/clientele${qs}`),
      () =>
        category && category !== 'All'
          ? fallbackClientele.filter((c) => c.category === category)
          : fallbackClientele
    );
  },

  getGallery: (site) => {
    const qs = site && site !== 'All' ? `?site=${encodeURIComponent(site)}` : '';
    return withFallback(
      () => request(`/gallery${qs}`),
      () =>
        site && site !== 'All'
          ? fallbackGallery.filter((g) => g.siteName === site)
          : fallbackGallery
    );
  },

  submitInquiry: async (payload) => {
    try {
      return await request('/inquiries', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
    } catch (err) {
      if (err.isStaticFallback || err.status >= 500 || !err.status) {
        return {
          message:
            'Inquiry received! For immediate response while the backend database is being linked, you may also call +91 9161301111 or email contact@sumruninfratech.com.',
          referenceId: `WEB-${Date.now().toString().slice(-6)}`
        };
      }
      throw err;
    }
  },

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
