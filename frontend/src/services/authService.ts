
import apiClient from './api';
import type {
  User,
  LoginPayload,
  RegisterPayload,
  AuthResponse,
} from '../types/auth';

const TOKEN_KEY = 'eduhyperrag_token';
const USER_KEY = 'eduhyperrag_user';

const authService = {
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  getCachedUser(): User | null {
    const cachedUser = localStorage.getItem(USER_KEY);

    if (!cachedUser) return null;

    try {
      return JSON.parse(cachedUser) as User;
    } catch {
      localStorage.removeItem(USER_KEY);
      return null;
    }
  },

  setSession(token: string, user: User | null): void {
    localStorage.setItem(TOKEN_KEY, token);

    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }

    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
  },

  async login(payload: LoginPayload): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      '/api/auth/login',
      payload
    );

    const authData = response.data;
    this.setSession(authData.access_token, authData.user);

    return authData;
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      '/api/auth/register',
      payload
    );

    const authData = response.data;
    this.setSession(authData.access_token, authData.user);

    return authData;
  },

  async getMe(): Promise<User> {
    const token = this.getToken();

    if (!token) {
      throw new Error('No authentication token found.');
    }

    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;

    const response = await apiClient.get<User>('/api/auth/me');

    localStorage.setItem(USER_KEY, JSON.stringify(response.data));

    return response.data;
  },

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    delete apiClient.defaults.headers.common.Authorization;
  },
};

export default authService;
