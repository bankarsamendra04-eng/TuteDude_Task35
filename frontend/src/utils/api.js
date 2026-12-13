const rawBaseUrl = (import.meta.env.VITE_API_URL || '').trim() || 'http://localhost:4000';

export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '');

export const buildApiUrl = (endpoint = '') => {
  const cleanEndpoint = String(endpoint).trim().replace(/^\/+/, '');
  return cleanEndpoint ? `${API_BASE_URL}/${cleanEndpoint}` : API_BASE_URL;
};
