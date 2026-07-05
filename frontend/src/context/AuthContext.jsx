import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_USER_PROFILE, MOCK_DASHBOARD } from '../utils/mockData';
import authService, { tokenHelpers } from '../services/authService';
import { ProfileService, ProgressService } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(MOCK_DASHBOARD);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);

  // 1. Initial Authentication Check on Mount
  useEffect(() => {
    const initializeAuth = async () => {
      const savedToken = tokenHelpers.get();
      if (savedToken && tokenHelpers.isValid()) {
        try {
          setToken(savedToken);
          setIsAuthenticated(true);
          
          // Sync profile & stats from API
          const profile = await ProfileService.getProfile();
          setUser(profile);
          
          const overview = await ProgressService.getOverview();
          setStats(prev => ({
            ...prev,
            overallProgress: overview.overall,
            resumeScore: overview.resume,
            codingScore: overview.coding,
            aptitudeScore: overview.aptitude,
            interviewScore: overview.interview,
            communicationScore: overview.communication,
            streak: overview.streak,
            xp: overview.xp,
            level: overview.level
          }));
        } catch (err) {
          console.warn("Failed to validate active token, clearing session", err);
          // Auto logout if validation fails
          tokenHelpers.remove();
          setUser(null);
          setToken(null);
          setIsAuthenticated(false);
        }
      } else {
        // Clear anything stale
        tokenHelpers.remove();
        setUser(null);
        setToken(null);
        setIsAuthenticated(false);
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  // Persist user details locally
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('stats', JSON.stringify(stats));
  }, [stats]);

  // Methods
  const login = async (jwtToken, userData) => {
    tokenHelpers.set(jwtToken);
    setToken(jwtToken);
    setUser(userData || MOCK_USER_PROFILE);
    setIsAuthenticated(true);
    
    // Sync backend progress stats post-login
    try {
      const overview = await ProgressService.getOverview();
      setStats(prev => ({
        ...prev,
        overallProgress: overview.overall,
        resumeScore: overview.resume,
        codingScore: overview.coding,
        aptitudeScore: overview.aptitude,
        interviewScore: overview.interview,
        communicationScore: overview.communication,
        streak: overview.streak,
        xp: overview.xp,
        level: overview.level
      }));
    } catch (err) {
      console.warn("Could not load progress overview", err);
    }
  };

  const logout = () => {
    authService.logout();
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = (profileData) => {
    setUser(profileData);
  };

  const updateAptitudeScore = (newScore) => {
    setStats(prev => {
      const aptitudeScore = Math.round((prev.aptitudeScore + newScore) / 2);
      const overallProgress = Math.round((prev.resumeScore + aptitudeScore + prev.codingScore + prev.interviewScore) / 4);
      return {
        ...prev,
        aptitudeScore,
        overallProgress
      };
    });
  };

  const updateCodingScore = () => {
    setStats(prev => {
      const codingScore = Math.min(100, prev.codingScore + 5);
      const overallProgress = Math.round((prev.resumeScore + prev.aptitudeScore + codingScore + prev.interviewScore) / 4);
      return {
        ...prev,
        codingScore,
        overallProgress
      };
    });
  };

  const updateResumeScore = (score) => {
    setStats(prev => {
      const overallProgress = Math.round((score + prev.aptitudeScore + prev.codingScore + prev.interviewScore) / 4);
      return {
        ...prev,
        resumeScore: score,
        overallProgress
      };
    });
  };

  const updateInterviewScore = (score) => {
    setStats(prev => {
      const interviewScore = Math.round((prev.interviewScore + score) / 2);
      const overallProgress = Math.round((prev.resumeScore + prev.aptitudeScore + prev.codingScore + interviewScore) / 4);
      return {
        ...prev,
        interviewScore,
        overallProgress
      };
    });
  };

  const addActivity = (activity) => {
    setStats(prev => {
      const newActivity = {
        id: Date.now(),
        ...activity,
        date: "Just now"
      };
      
      const updatedActivityChart = [...prev.weeklyActivity];
      const todayIndex = new Date().getDay();
      const mappedIndex = todayIndex === 0 ? 6 : todayIndex - 1;
      
      if (activity.type === 'coding') {
        updatedActivityChart[mappedIndex].coding += 1;
      } else if (activity.type === 'interview') {
        updatedActivityChart[mappedIndex].interviews += 1;
      } else if (activity.type === 'aptitude') {
        updatedActivityChart[mappedIndex].aptitude += 2;
      }

      return {
        ...prev,
        recentActivities: [newActivity, ...prev.recentActivities.slice(0, 5)],
        weeklyActivity: updatedActivityChart
      };
    });
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      stats,
      isAuthenticated,
      loading,
      login,
      logout,
      updateProfile,
      updateAptitudeScore,
      updateCodingScore,
      updateResumeScore,
      updateInterviewScore,
      addActivity
    }}>
      {loading ? (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest animate-pulse">Initializing PrepAgent...</p>
        </div>
      ) : children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
