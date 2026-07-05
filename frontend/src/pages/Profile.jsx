import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Award, Star, Flame, Zap, Target, BookOpen, 
  Settings, PenTool, ExternalLink, Calendar, MapPin, Briefcase, GraduationCap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  
  // Dummy data for visual presentation
  const stats = { xp: 3240, streak: 12, ranking: 'Top 5%', solved: 215 };
  
  const badges = [
    { icon: '🔥', name: '7 Day Streak', desc: 'Active for a full week' },
    { icon: '⚡', name: 'Speedster', desc: 'Solved 10 Qs in 5 mins' },
    { icon: '🎯', name: 'Marksman', desc: '100% Accuracy in Test' },
    { icon: '🌟', name: 'Rising Star', desc: 'Reached Level 10' }
  ];

  const heatmapData = Array.from({ length: 90 }, () => Math.floor(Math.random() * 5));

  return (
    <div className="max-w-6xl mx-auto space-y-6 font-sans pb-20">
      
      {/* HEADER HERO */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm relative">
        {/* Cover Photo Area */}
        <div className="h-48 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
          <button onClick={() => setEditMode(e => !e)} className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-xl text-white transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
        
        <div className="px-8 pb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-end mb-6">
            <div className="w-32 h-32 rounded-2xl bg-white p-2 shadow-xl shrink-0 -mt-16 z-10">
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-4xl font-extrabold text-blue-600">
                {user?.fullName?.split(' ').map(n => n[0]).join('') || 'U'}
              </div>
            </div>
            
            <div className="flex-1">
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{user?.fullName || 'Guest User'}</h1>
              <p className="text-blue-600 font-bold text-sm mb-2">{user?.targetRole || 'Software Engineer'} Candidate</p>
              
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Chennai, India</span>
                <span className="flex items-center gap-1.5"><GraduationCap className="w-4 h-4" /> B.Tech CS (2025)</span>
                <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" /> Targeting: Google, Microsoft</span>
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <button onClick={() => setEditMode(e => !e)} className={`flex-1 md:flex-none px-6 py-2.5 font-extrabold rounded-xl transition-colors shadow-md text-sm ${editMode ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20'}`}>
                {editMode ? '✓ Save Profile' : 'Edit Profile'}
              </button>
              <button onClick={() => window.open('https://linkedin.com', '_blank')} title="View on LinkedIn" className="px-4 py-2.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 text-slate-700 font-bold rounded-xl transition-colors flex items-center justify-center gap-1">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* STATS OVERVIEW */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-sm font-extrabold text-slate-800 mb-4">Performance Stats</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-violet-50 rounded-xl border border-violet-100">
                <Zap className="w-5 h-5 text-violet-500 mb-2" />
                <div className="text-xl font-extrabold text-violet-700">{stats.xp}</div>
                <div className="text-[10px] font-bold text-violet-600/70 uppercase">Total XP</div>
              </div>
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                <Flame className="w-5 h-5 text-amber-500 mb-2" />
                <div className="text-xl font-extrabold text-amber-700">{stats.streak} Days</div>
                <div className="text-[10px] font-bold text-amber-600/70 uppercase">Current Streak</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <Target className="w-5 h-5 text-blue-500 mb-2" />
                <div className="text-xl font-extrabold text-blue-700">{stats.ranking}</div>
                <div className="text-[10px] font-bold text-blue-600/70 uppercase">Global Rank</div>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <BookOpen className="w-5 h-5 text-emerald-500 mb-2" />
                <div className="text-xl font-extrabold text-emerald-700">{stats.solved}</div>
                <div className="text-[10px] font-bold text-emerald-600/70 uppercase">Problems Solved</div>
              </div>
            </div>
          </div>

          {/* SKILLS */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-sm font-extrabold text-slate-800 mb-4">Verified Skills</h2>
            <div className="space-y-4">
              {[
                { name: 'Data Structures', level: 85 },
                { name: 'Algorithms', level: 75 },
                { name: 'React.js', level: 90 },
                { name: 'System Design', level: 60 }
              ].map(skill => (
                <div key={skill.name}>
                  <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* LEARNING CALENDAR (HEATMAP) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-500" /> Learning Calendar
              </h2>
              <span className="text-xs font-bold text-slate-400">Last 90 Days</span>
            </div>
            
            <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1.5">
              {heatmapData.map((val, i) => {
                let bg = 'bg-slate-100';
                if (val === 1) bg = 'bg-emerald-200';
                if (val === 2) bg = 'bg-emerald-300';
                if (val === 3) bg = 'bg-emerald-400';
                if (val >= 4) bg = 'bg-emerald-500';
                return (
                  <div key={i} className={`aspect-square rounded-sm ${bg} hover:ring-2 hover:ring-slate-300 transition-all cursor-pointer`} title={`${val} activities`} />
                );
              })}
            </div>
            
            <div className="flex items-center justify-end gap-2 mt-4 text-[10px] font-bold text-slate-500">
              <span>Less</span>
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded-sm bg-slate-100" />
                <div className="w-3 h-3 rounded-sm bg-emerald-200" />
                <div className="w-3 h-3 rounded-sm bg-emerald-300" />
                <div className="w-3 h-3 rounded-sm bg-emerald-400" />
                <div className="w-3 h-3 rounded-sm bg-emerald-500" />
              </div>
              <span>More</span>
            </div>
          </div>

          {/* BADGES & ACHIEVEMENTS */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-sm font-extrabold text-slate-800 mb-6 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" /> Earned Badges
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {badges.map((b, i) => (
                <div key={i} className="flex flex-col items-center text-center p-4 rounded-2xl border border-amber-100 bg-amber-50/50 hover:bg-amber-50 hover:scale-105 transition-all cursor-pointer">
                  <div className="text-3xl mb-2 drop-shadow-sm">{b.icon}</div>
                  <h3 className="font-extrabold text-slate-800 text-xs mb-1">{b.name}</h3>
                  <p className="text-[10px] font-medium text-slate-500 leading-tight">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-sm font-extrabold text-slate-800 mb-6">Recent Activity</h2>
            <div className="relative before:absolute before:inset-y-0 before:left-3.5 before:w-0.5 before:bg-slate-100 space-y-6">
              {[
                { type: 'Coding', text: 'Solved "Two Sum" in 4 mins', time: '2 hours ago', icon: '💻', color: 'bg-blue-100' },
                { type: 'Aptitude', text: 'Completed Time & Work Assessment', time: 'Yesterday', icon: '🧮', color: 'bg-violet-100' },
                { type: 'Interview', text: 'Scored 85% in HR Mock Interview', time: '2 days ago', icon: '🎤', color: 'bg-emerald-100' }
              ].map((act, i) => (
                <div key={i} className="relative z-10 flex gap-4 items-start">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${act.color} ring-4 ring-white`}>
                    {act.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">{act.text}</p>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
