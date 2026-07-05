/**
 * API Services — AI Placement Preparation Agent
 * ─────────────────────────────────────────────
 * Axios instance with JWT interceptors, refresh-token logic,
 * and mock fallback for offline/demo mode.
 *
 * To switch from mock → real backend:
 *   1. Set VITE_API_URL in your .env file
 *   2. Set VITE_USE_MOCK=false
 */

import axios from 'axios';
import * as mockData from '../utils/mockData';

// ─── CONFIG ─────────────────────────────────────────────────────────
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'; // default: true (mock mode)
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// ─── AXIOS INSTANCE ──────────────────────────────────────────────────
const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// ─── REQUEST INTERCEPTOR: Attach JWT ────────────────────────────────
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── RESPONSE INTERCEPTOR: Handle 401, refresh token ────────────────
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => error ? prom.reject(error) : prom.resolve(token));
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return apiClient(originalRequest);
        }).catch(err => Promise.reject(err));
      }
      originalRequest._retry = true;
      isRefreshing = true;
      const refreshToken = localStorage.getItem('refresh_token');
      try {
        const { data } = await axios.post(`${API_BASE}/auth/refresh`, { refresh_token: refreshToken });
        localStorage.setItem('token', data.access_token);
        processQueue(null, data.access_token);
        originalRequest.headers.Authorization = `Bearer ${data.access_token}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.removeItem('token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login?expired=true';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);

// ─── UTILITY ─────────────────────────────────────────────────────────
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const mockOr = async (mockFn, realFn) => {
  if (USE_MOCK) return mockFn();
  try { return await realFn(); }
  catch (err) {
    console.warn('[API] Real endpoint failed, falling back to mock:', err.message);
    return mockFn();
  }
};

// ─────────────────────────────────────────────────────────────────────
// AUTH SERVICE
// ─────────────────────────────────────────────────────────────────────
export const AuthService = {
  login: async (email, password) => {
    return mockOr(
      async () => {
        await delay(800);
        // Mock: accept any credentials
        const token = `mock_jwt_${Date.now()}`;
        localStorage.setItem('access_token', token);
        return { access_token: token, token_type: 'bearer', user: mockData.MOCK_USER_PROFILE };
      },
      async () => {
        const form = new FormData();
        form.append('username', email);
        form.append('password', password);
        const { data } = await apiClient.post('/auth/login', form, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        localStorage.setItem('access_token', data.access_token);
        if (data.refresh_token) localStorage.setItem('refresh_token', data.refresh_token);
        return data;
      }
    );
  },

  register: async (userData) => {
    return mockOr(
      async () => {
        await delay(1000);
        return { message: 'User registered successfully', user: { ...userData, id: Date.now() } };
      },
      async () => {
        const { data } = await apiClient.post('/auth/register', userData);
        return data;
      }
    );
  },

  getMe: async () => {
    return mockOr(
      async () => { await delay(300); return mockData.MOCK_USER_PROFILE; },
      async () => { const { data } = await apiClient.get('/auth/me'); return data; }
    );
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },
};

// ─────────────────────────────────────────────────────────────────────
// DASHBOARD SERVICE
// ─────────────────────────────────────────────────────────────────────
export const DashboardService = {
  getStats: async () => mockOr(
    async () => { await delay(600); return mockData.MOCK_DASHBOARD; },
    async () => { const { data } = await apiClient.get('/dashboard/stats'); return data; }
  ),

  getActivity: async () => mockOr(
    async () => { await delay(400); return mockData.MOCK_DASHBOARD.recentActivities; },
    async () => { const { data } = await apiClient.get('/dashboard/activity'); return data; }
  ),

  getWeeklySummary: async () => mockOr(
    async () => { await delay(500); return mockData.MOCK_DASHBOARD.weeklyActivity; },
    async () => { const { data } = await apiClient.get('/dashboard/weekly-summary'); return data; }
  ),
};

// ─────────────────────────────────────────────────────────────────────
// APTITUDE SERVICE
// ─────────────────────────────────────────────────────────────────────
export const AptitudeService = {
  getCategories: async () => mockOr(
    async () => { await delay(400); return mockData.MOCK_APTITUDE_CATEGORIES; },
    async () => { const { data } = await apiClient.get('/aptitude/categories'); return data; }
  ),

  getQuestions: async (category) => mockOr(
    async () => { await delay(500); return mockData.MOCK_APTITUDE_QUESTIONS[category] || []; },
    async () => { const { data } = await apiClient.get(`/aptitude/questions/${category}`); return data; }
  ),

  submitQuiz: async (category, answers) => mockOr(
    async () => {
      await delay(800);
      const questions = mockData.MOCK_APTITUDE_QUESTIONS[category] || [];
      let correct = 0;
      questions.forEach((q, i) => { if (answers[i] === q.correctIndex) correct++; });
      return { correct, total: questions.length, percentage: Math.round((correct / questions.length) * 100) };
    },
    async () => {
      const { data } = await apiClient.post('/aptitude/submit', { category, answers });
      return data;
    }
  ),

  getHistory: async () => mockOr(
    async () => { await delay(400); return []; },
    async () => { const { data } = await apiClient.get('/aptitude/history'); return data; }
  ),
};

// ─────────────────────────────────────────────────────────────────────
// CODING SERVICE
// ─────────────────────────────────────────────────────────────────────
export const CodingService = {
  getProblems: async () => mockOr(
    async () => { await delay(500); return mockData.MOCK_CODING_PROBLEMS; },
    async () => { const { data } = await apiClient.get('/coding/problems'); return data; }
  ),

  getProblem: async (id) => mockOr(
    async () => { await delay(300); return mockData.MOCK_CODING_PROBLEMS.find(p => p.id === id); },
    async () => { const { data } = await apiClient.get(`/coding/problems/${id}`); return data; }
  ),

  submitSolution: async (problemId, code, language) => mockOr(
    async () => {
      await delay(1500);
      const clean = code.trim().replace(/\s/g, '');
      if (clean.length < 25) return { status: 'Wrong Answer', testCasesRun: 2, testCasesPassed: 0, runTimeMs: 12 };
      return {
        status: 'Accepted',
        testCasesRun: 2, testCasesPassed: 2,
        runTimeMs: Math.floor(Math.random() * 50) + 10,
        memoryUsageKb: Math.floor(Math.random() * 2000) + 4000,
      };
    },
    async () => {
      const { data } = await apiClient.post('/coding/submit', { problem_id: problemId, code, language });
      return data;
    }
  ),

  getSubmissions: async () => mockOr(
    async () => { await delay(400); return []; },
    async () => { const { data } = await apiClient.get('/coding/submissions'); return data; }
  ),
};

// ─────────────────────────────────────────────────────────────────────
// RESUME SERVICE
// ─────────────────────────────────────────────────────────────────────
export const ResumeService = {
  analyzeResume: async (file) => mockOr(
    async () => {
      await delay(2000);
      const multiplier = file ? (file.name.length % 5) : 0;
      const score = 70 + multiplier * 5;
      return {
        score,
        checklist: mockData.MOCK_RESUME_CHECKLIST.map((item, i) => ({
          ...item, found: i === 4 ? file.name.length > 15 : item.found,
        })),
        keywords: {
          missing: score > 85 ? ['Kubernetes'] : mockData.MOCK_RESUME_KEYWORDS.missing,
          found: score > 85
            ? [...mockData.MOCK_RESUME_KEYWORDS.found, 'Docker', 'CI/CD Pipeline']
            : mockData.MOCK_RESUME_KEYWORDS.found,
        },
        recommendations: [
          'Include links to live websites or GitHub repositories for your key projects.',
          'Add measurable metrics in your work experiences (e.g. "Optimized render speeds by 20%").',
          'Target missing skills like system architecture or containerization.',
        ],
        ats_breakdown: { formatting: 92, keywords: score, readability: 88, length: 85 },
      };
    },
    async () => {
      const formData = new FormData();
      formData.append('file', file);
      const { data } = await apiClient.post('/resume/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return data;
    }
  ),
};

// ─────────────────────────────────────────────────────────────────────
// INTERVIEW SERVICE
// ─────────────────────────────────────────────────────────────────────
export const InterviewService = {
  getRoles: async () => mockOr(
    async () => { await delay(300); return mockData.MOCK_INTERVIEW_SESSIONS.roles; },
    async () => { const { data } = await apiClient.get('/interview/roles'); return data; }
  ),

  startSession: async (roleId) => mockOr(
    async () => {
      await delay(500);
      return {
        sessionId: `int-${Math.floor(Math.random() * 100000)}`,
        questions: mockData.MOCK_INTERVIEW_SESSIONS.questions[roleId] || [],
        roleName: mockData.MOCK_INTERVIEW_SESSIONS.roles.find(r => r.id === roleId)?.name || 'Software Engineer',
      };
    },
    async () => {
      const { data } = await apiClient.post('/interview/start', { role_id: roleId });
      return data;
    }
  ),

  submitAnswer: async (sessionId, questionId, textAnswer) => mockOr(
    async () => {
      await delay(1200);
      const wordCount = textAnswer.trim().split(/\s+/).length;
      let score = 50, feedback = 'Brief answer. Elaborate more.', suggestions = 'Use STAR method.';
      if (wordCount > 30) { score = 75; feedback = 'Good explanation.'; suggestions = 'Add edge cases.'; }
      if (wordCount > 60) { score = 92; feedback = 'Outstanding response!'; suggestions = 'Great pacing!'; }
      return {
        score, feedback, suggestions,
        metrics: {
          relevance: score,
          grammar: Math.floor(Math.random() * 15) + 80,
          clarity: Math.floor(Math.random() * 15) + 80,
          vocabulary: Math.floor(Math.random() * 15) + 80,
        },
      };
    },
    async () => {
      const { data } = await apiClient.post('/interview/submit-answer', {
        session_id: sessionId, question_id: questionId, answer: textAnswer,
      });
      return data;
    }
  ),

  getHistory: async () => mockOr(
    async () => { await delay(400); return []; },
    async () => { const { data } = await apiClient.get('/interview/history'); return data; }
  ),
};

// ─────────────────────────────────────────────────────────────────────
// ROADMAP SERVICE
// ─────────────────────────────────────────────────────────────────────
export const RoadmapService = {
  getCurrent: async () => mockOr(
    async () => {
      await delay(500);
      return {
        targetRole: 'Software Engineer',
        dreamCompany: 'Google',
        currentWeek: 3,
        totalWeeks: 8,
        overallCompletion: 35,
        generatedAt: new Date().toISOString(),
      };
    },
    async () => { const { data } = await apiClient.get('/roadmap/current'); return data; }
  ),

  generateRoadmap: async (params) => mockOr(
    async () => {
      await delay(2000);
      return { success: true, message: 'Roadmap generated', roadmapId: Date.now() };
    },
    async () => {
      const { data } = await apiClient.post('/roadmap/generate', params);
      return data;
    }
  ),

  getDailyChecklist: async () => mockOr(
    async () => {
      await delay(400);
      return [
        { id: 1, type: 'coding', description: 'Solve 2 LeetCode problems (Arrays)', xp: 30, completed: false },
        { id: 2, type: 'aptitude', description: 'Practice 10 Aptitude questions', xp: 20, completed: true },
        { id: 3, type: 'interview', description: 'Practice self-introduction (2 min)', xp: 25, completed: false },
        { id: 4, type: 'resume', description: 'Add one new project bullet point', xp: 15, completed: false },
        { id: 5, type: 'system-design', description: 'Study Caching (Redis) concepts', xp: 35, completed: false },
      ];
    },
    async () => { const { data } = await apiClient.get('/roadmap/daily-checklist'); return data; }
  ),

  completeTask: async (taskId) => mockOr(
    async () => { await delay(300); return { success: true, xp_gained: 25 }; },
    async () => {
      const { data } = await apiClient.put(`/roadmap/task/${taskId}/complete`);
      return data;
    }
  ),
};

// ─────────────────────────────────────────────────────────────────────
// PROGRESS SERVICE
// ─────────────────────────────────────────────────────────────────────
export const ProgressService = {
  getOverview: async () => mockOr(
    async () => {
      await delay(500);
      return {
        overall: 72,
        resume: 85,
        coding: 65,
        aptitude: 78,
        interview: 80,
        communication: 74,
        roadmap: 45,
        streak: 7,
        xp: 2840,
        level: 12,
      };
    },
    async () => { const { data } = await apiClient.get('/progress/overview'); return data; }
  ),

  getWeekly: async () => mockOr(
    async () => {
      await delay(400);
      return mockData.MOCK_DASHBOARD.weeklyActivity;
    },
    async () => { const { data } = await apiClient.get('/progress/weekly'); return data; }
  ),

  getAchievements: async () => mockOr(
    async () => {
      await delay(400);
      return [
        { id: 1, name: '7 Day Streak', icon: '🔥', earned: true, date: '2026-07-01' },
        { id: 2, name: '100 Problems Solved', icon: '⚡', earned: true, date: '2026-06-28' },
        { id: 3, name: 'Interview Expert', icon: '🎤', earned: true, date: '2026-06-20' },
        { id: 4, name: 'Grammar Pro', icon: '📝', earned: false },
        { id: 5, name: 'Speed Coder', icon: '🚀', earned: false },
        { id: 6, name: 'Top 10%', icon: '🏆', earned: false },
      ];
    },
    async () => { const { data } = await apiClient.get('/progress/achievements'); return data; }
  ),
};

// ─────────────────────────────────────────────────────────────────────
// PROFILE SERVICE
// ─────────────────────────────────────────────────────────────────────
export const ProfileService = {
  getProfile: async () => mockOr(
    async () => { await delay(300); return mockData.MOCK_USER_PROFILE; },
    async () => { const { data } = await apiClient.get('/profile'); return data; }
  ),

  updateProfile: async (updatedData) => mockOr(
    async () => { await delay(500); return { success: true, profile: updatedData }; },
    async () => { const { data } = await apiClient.put('/profile', updatedData); return data; }
  ),
};

export default apiClient;
