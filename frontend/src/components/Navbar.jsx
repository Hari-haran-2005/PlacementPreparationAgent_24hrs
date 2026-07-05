import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, Sparkles, Moon, Sun, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SEARCHABLE_INDEX = [
  // Companies
  { name: 'Google', category: 'Company Hub', path: '/company-hub' },
  { name: 'Microsoft', category: 'Company Hub', path: '/company-hub' },
  { name: 'Amazon', category: 'Company Hub', path: '/company-hub' },
  { name: 'TCS', category: 'Company Hub', path: '/company-hub' },
  { name: 'Wipro', category: 'Company Hub', path: '/company-hub' },
  
  // Aptitude
  { name: 'Time & Work', category: 'Aptitude Practice', path: '/aptitude' },
  { name: 'Time Speed Distance', category: 'Aptitude Practice', path: '/aptitude' },
  { name: 'Permutations & Combinations', category: 'Aptitude Practice', path: '/aptitude' },
  { name: 'Syllogism', category: 'Aptitude Practice', path: '/aptitude' },
  { name: 'Blood Relation', category: 'Aptitude Practice', path: '/aptitude' },

  // Coding
  { name: 'Two Sum', category: 'Coding Arena', path: '/coding' },
  { name: '3Sum', category: 'Coding Arena', path: '/coding' },
  { name: 'Merge Intervals', category: 'Coding Arena', path: '/coding' },
  { name: 'Climbing Stairs', category: 'Coding Arena', path: '/coding' },
  { name: 'Binary Search', category: 'Coding Arena', path: '/coding' },

  // Interview Questions
  { name: 'Tell me about yourself (HR)', category: 'AI Interview Coach', path: '/interview' },
  { name: 'Java equals() vs ==', category: 'AI Interview Coach', path: '/interview' },
  { name: 'Python GIL (Global Interpreter Lock)', category: 'AI Interview Coach', path: '/interview' },
  { name: 'TCP 3-Way Handshake', category: 'AI Interview Coach', path: '/interview' },
  { name: 'ACID Properties in DBMS', category: 'AI Interview Coach', path: '/interview' }
];

export default function Navbar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isDark, setIsDark] = useState(false); // Placeholder for theme toggle

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchFocused, setSearchFocused] = useState(false);

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    if (!val.trim()) {
      setSearchResults([]);
      return;
    }
    const filtered = SEARCHABLE_INDEX.filter(item => 
      item.name.toLowerCase().includes(val.toLowerCase()) ||
      item.category.toLowerCase().includes(val.toLowerCase())
    ).slice(0, 5);
    setSearchResults(filtered);
  };

  // Map route path to page header titles
  const getPageTitle = (path) => {
    switch (path) {
      case '/': return 'Dashboard';
      case '/aptitude': return 'Aptitude Arena';
      case '/coding': return 'Coding Arena';
      case '/resume': return 'Resume Analyzer';
      case '/interview': return 'AI Interview Coach';
      case '/progress': return 'Analytics';
      case '/profile': return 'My Profile';
      case '/roadmap': return 'Learning Roadmap';
      case '/company-hub': return 'Company Hub';
      default: return 'PrepAgent';
    }
  };

  const mockAlerts = [
    { id: 1, text: "Resume score updated to 85%", time: "30m ago" },
    { id: 2, text: "New coding challenges available in Stack", time: "2h ago" },
    { id: 3, text: "Mock Interview report for Software Engineer is ready", time: "1d ago" }
  ];

  return (
    <header className="h-16 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 px-6 flex items-center justify-between sticky top-0 z-40 transition-all duration-300">
      
      {/* Page Title & Hamburger Trigger */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus:outline-none transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex flex-col">
          <h1 className="text-xl font-extrabold text-slate-800 tracking-tight leading-none m-0 p-0">
            {getPageTitle(location.pathname)}
          </h1>
        </div>
      </div>

      {/* Action panel */}
      <div className="flex items-center gap-4">
        {/* Search Input */}
        <div className="hidden md:flex items-center relative group">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none group-focus-within:text-blue-500 transition-colors" />
          <input
            type="text"
            placeholder="Search problems, topics..."
            value={searchQuery}
            onChange={e => handleSearchChange(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
            className="w-64 pl-10 pr-4 py-2 bg-slate-100/50 border border-transparent rounded-xl text-xs font-semibold text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all duration-300 shadow-sm"
          />
          {searchQuery && (
            <button onClick={() => handleSearchChange('')} className="absolute right-3 text-slate-400 hover:text-slate-600 text-xs">
              ✕
            </button>
          )}

          {/* Search Dropdown */}
          {searchFocused && searchResults.length > 0 && (
            <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 py-2 animate-in slide-in-from-top-2 fade-in duration-200">
              <div className="px-4 py-1.5 border-b border-slate-100 text-left">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Global Search Results</span>
              </div>
              <div className="divide-y divide-slate-100">
                {searchResults.map((item, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => { navigate(item.path); handleSearchChange(''); }}
                    className="px-4 py-3 hover:bg-slate-50 transition-colors duration-150 cursor-pointer text-left"
                  >
                    <p className="text-xs font-bold text-slate-700">{item.name}</p>
                    <span className="inline-block text-[9px] font-extrabold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded mt-1 uppercase tracking-wider">{item.category}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* AI Quick Ask Button */}
        <button className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-extrabold hover:shadow-lg hover:scale-105 transition-all shadow-blue-500/20">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span>Ask AI</span>
        </button>

        {/* Theme Toggle */}
        <button 
          onClick={() => setIsDark(!isDark)}
          className="p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 rounded-xl transition-all duration-300"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 rounded-xl transition-all duration-300 relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white animate-pulse" />
          </button>

          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-100 rounded-2xl shadow-xl z-50 py-2 animate-in slide-in-from-top-2 fade-in duration-200">
                <div className="px-4 py-3 border-b border-slate-50 flex items-center justify-between">
                  <span className="font-extrabold text-sm text-slate-800">Notifications</span>
                  <button className="text-xs text-blue-600 hover:text-blue-700 font-bold transition-colors">Clear all</button>
                </div>
                <div className="divide-y divide-slate-50 max-h-80 overflow-y-auto">
                  {mockAlerts.map(alert => (
                    <div key={alert.id} className="px-4 py-3 hover:bg-slate-50 transition-colors duration-150 cursor-pointer">
                      <p className="text-xs font-semibold text-slate-700 leading-relaxed">{alert.text}</p>
                      <span className="text-[10px] font-bold text-slate-400 mt-1 block">{alert.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile Dropdown Indicator */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200/80 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shadow-sm">
            {user?.fullName?.split(' ').map(n => n[0]).join('') || 'U'}
          </div>
        </div>
      </div>
    </header>
  );
}
