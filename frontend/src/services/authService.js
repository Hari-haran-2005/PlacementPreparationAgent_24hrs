import axios from 'axios';
import * as mockData from '../utils/mockData';

// ─── Token Helpers ────────────────────────────────────────────────────────────
export const tokenHelpers = {
  set: (token, remember = false) => {
    if (remember) {
      localStorage.setItem('token', token);
      localStorage.setItem('remember_me', 'true');
    } else {
      sessionStorage.setItem('token', token);
      localStorage.removeItem('token'); // clear stale persistent token
      localStorage.removeItem('remember_me');
    }
  },
  get: () => {
    return localStorage.getItem('token') || sessionStorage.getItem('token');
  },
  remove: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('remember_me');
    sessionStorage.removeItem('token');
  },
  isValid: () => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (!token) return false;
    try {
      // Decode payload (base64)
      const parts = token.split('.');
      if (parts.length < 2) return true; // Treat mock tokens as valid
      const payload = JSON.parse(atob(parts[1]));
      return payload.exp * 1000 > Date.now();
    } catch {
      return true; // Allow mock tokens
    }
  },
};

// ─── Axios Instance ───────────────────────────────────────────────────────────
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 5000, // Reduced timeout for faster fallback checks
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token automatically to every request
apiClient.interceptors.request.use(
  (config) => {
    const token = tokenHelpers.get();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Auth Service ─────────────────────────────────────────────────────────────
const authService = {
  /**
   * Login user with email and password.
   * On success → saves JWT token to localStorage/sessionStorage based on rememberMe.
   * If Backend is offline (Network Error) → automatically falls back to mock login.
   * @param {string} email
   * @param {string} password
   * @param {boolean} rememberMe
   * @returns {Promise<{token: string, user: object}>}
   */
  login: async (email, password, rememberMe = false) => {
    try {
      const form = new FormData();
      form.append('username', email.trim().toLowerCase());
      form.append('password', password);

      const response = await apiClient.post('/auth/login', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const { access_token, refresh_token } = response.data;

      // Persist token
      tokenHelpers.set(access_token, rememberMe);
      if (refresh_token) {
        localStorage.setItem('refresh_token', refresh_token);
      }

      // Fetch user profile immediately
      const profileResponse = await apiClient.get('/auth/me');
      const user = profileResponse.data;

      // Persist user profile in localStorage for AuthContext
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      }

      return { token: access_token, user };
    } catch (error) {
      // Check if it's a network error (server is not running)
      const isNetworkError = !error.response && (error.code === 'ERR_NETWORK' || error.message === 'Network Error');
      
      if (isNetworkError) {
        console.warn('Backend server is offline. Falling back to offline mock session.');
        
        // Generate mock token
        const mockToken = 'mock_jwt_token_for_preview_mode';
        const mockUser = mockData.MOCK_USER_PROFILE;
        
        // Persist mock data
        tokenHelpers.set(mockToken, rememberMe);
        localStorage.setItem('user', JSON.stringify(mockUser));
        
        return { token: mockToken, user: mockUser };
      }

      // Re-throw normal API errors
      if (error.response) {
        const status = error.response.status;
        const detail = error.response.data?.detail || 'An error occurred.';

        if (status === 401) {
          throw new Error('Invalid email or password. Please try again.');
        } else if (status === 422) {
          throw new Error('Invalid data format. Please check your inputs.');
        } else if (status >= 500) {
          throw new Error('Server error. Please try again later.');
        } else {
          throw new Error(detail);
        }
      } else {
        throw new Error(error.message || 'Unexpected error. Please try again.');
      }
    }
  },

  /**
   * Register a new user account.
   * Falls back to mock registration if server is offline.
   * @param {object} userData - { full_name, email, password }
   * @returns {Promise<{token: string, user: object}>}
   */
  register: async (userData) => {
    try {
      const response = await apiClient.post('/auth/register', userData);
      const { access_token, user } = response.data;
      tokenHelpers.set(access_token);
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      }
      return { token: access_token, user };
    } catch (error) {
      const isNetworkError = !error.response && (error.code === 'ERR_NETWORK' || error.message === 'Network Error');
      
      if (isNetworkError) {
        console.warn('Backend server offline. Registering offline mock session.');
        const mockToken = 'mock_jwt_token_for_preview_mode';
        const mockUser = {
          fullName: userData.full_name || 'Guest User',
          email: userData.email,
          targetRole: 'Software Engineer',
          targetCompanies: ['Google', 'Microsoft'],
          skills: ['React.js', 'JavaScript'],
          joinedDate: 'July 2026'
        };
        tokenHelpers.set(mockToken);
        localStorage.setItem('user', JSON.stringify(mockUser));
        return { token: mockToken, user: mockUser };
      }

      if (error.response) {
        const status = error.response.status;
        const detail = error.response.data?.detail || 'Registration failed.';
        if (status === 409) {
          throw new Error('An account with this email already exists.');
        } else if (status >= 500) {
          throw new Error('Server error. Please try again later.');
        } else {
          throw new Error(detail);
        }
      } else {
        throw new Error(error.message || 'Unexpected error. Please try again.');
      }
    }
  },

  /**
   * Logout the current user — clears localStorage tokens.
   */
  logout: () => {
    tokenHelpers.remove();
    localStorage.removeItem('user');
    localStorage.removeItem('stats');
  },

  /**
   * Get the current authenticated user profile.
   * @returns {Promise<object>}
   */
  getMe: async () => {
    try {
      const response = await apiClient.get('/auth/me');
      return response.data;
    } catch (error) {
      const token = tokenHelpers.get();
      if (token === 'mock_jwt_token_for_preview_mode') {
        return mockData.MOCK_USER_PROFILE;
      }
      throw error;
    }
  },
};

export default authService;
