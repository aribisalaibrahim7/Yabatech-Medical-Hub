const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL;
const defaultApiBaseUrl = import.meta.env.PROD
  ? 'https://yabatech-medical-hub.vercel.app'
  : '';
const apiBaseUrl = (configuredApiBaseUrl ?? defaultApiBaseUrl).trim().replace(/\/+$/, '');

export function apiFetch(path, options) {
  return fetch(`${apiBaseUrl}${path}`, options);
}
