import axios, { AxiosInstance, AxiosError } from 'axios';
import { HealthResponse } from '../types/api';

// Use explicit VITE_API_BASE_URL if provided; otherwise default to same-origin ('')
// so public tunnels, LAN access, Vite proxy, and cloud deployments all work seamlessly.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Response interceptor for consistent error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      console.warn(`[API] Server responded with status ${error.response.status}`);
    } else if (error.request) {
      console.warn('[API] No response received from server. Backend may be offline.');
    } else {
      console.warn('[API] Request initialization error:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * Checks FastAPI backend health status
 */
export async function getBackendHealth(): Promise<HealthResponse | null> {
  try {
    const response = await apiClient.get<HealthResponse>('/api/health');
    return response.data;
  } catch (error) {
    return null;
  }
}

export default apiClient;
