import axios from 'axios';

const AUTH_BASE = import.meta.env.VITE_AUTH_API_URL || 'http://127.0.0.1:8000/api/auth';
const PROFILE_BASE = import.meta.env.VITE_PROFILE_API_URL || 'http://127.0.0.1:8001/api/v1';

function createClient(baseURL: string) {
  const instance = axios.create({
    baseURL,
    headers: { 'Content-Type': 'application/json' },
  });

  // Attach access token
  instance.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Handle 401 — attempt token refresh
  instance.interceptors.response.use(
    (res) => res,
    async (error) => {
      const original = error.config;
      if (error.response?.status === 401 && !original._retry) {
        original._retry = true;
        const refresh = localStorage.getItem('refresh_token');
        if (refresh) {
          try {
            const { data } = await axios.post(`${AUTH_BASE}/refresh/`, { refresh });
            localStorage.setItem('access_token', data.access);
            original.headers.Authorization = `Bearer ${data.access}`;
            return instance(original);
          } catch {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            window.location.href = '/login';
          }
        }
      }
      return Promise.reject(error);
    }
  );

  return instance;
}

export const authClient = createClient(AUTH_BASE);
export const profileClient = createClient(PROFILE_BASE);
