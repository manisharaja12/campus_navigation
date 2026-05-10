const base =
  (typeof process !== 'undefined' && process.env?.REACT_APP_API_URL) || '/api';

async function request(path, options = {}) {
  const url = `${base.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const locationsApi = {
  list: () => request('/locations'),
  get: (id) => request(`/locations/${id}`),
  create: (body) => request('/locations', { method: 'POST', body: JSON.stringify(body) }),
};

export const usersApi = {
  list: () => request('/users'),
};
