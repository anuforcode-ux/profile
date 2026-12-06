import { apiRequest } from './apiClient';

export const projectService = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/projects${query ? `?${query}` : ''}`);
  },
  getById: (id) => apiRequest(`/projects/${id}`),
};

export const skillService = {
  getAll: () => apiRequest('/skills'),
};

export const achievementService = {
  getAll: () => apiRequest('/achievements'),
};

export const contactService = {
  submit: (payload) =>
    apiRequest('/contact', {
      method: 'POST',
      body: payload,
      timeoutMs: 8000,
    }),
};
