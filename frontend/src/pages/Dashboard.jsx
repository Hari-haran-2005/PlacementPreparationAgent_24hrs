import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import {
  Sparkles, Target, Trophy, Clock, Brain, MessageSquare, Code,
  FileText, Briefcase, ChevronRight, Zap, CheckCircle2, Play, Calendar,
  TrendingUp, Activity, Award, Star, BookOpen, Send, Loader2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import ChartContainer from '../components/ChartContainer';

// --- Dummy Data ---
const TODAY_GOALS = [
  { id: 1, title: 'Solve 2 Coding Problems', time: '45m', xp: 50, type: 'coding', completed: true, icon: Code },
  { id: 2, title: 'Complete 1 Aptitude Quiz', time: '30m', xp: 40, type: 'aptitude', completed: false, icon: Brain },
  { id: 3, title: 'Update Resume', time: '20m', xp: 30, type: 'resume', completed: false, icon: FileText },
  { id: 4, title: 'Practice Mock Interview', time: '60m', xp: 100, type: 'interview', completed: false, icon: MessageSquare },
  { id: 5, title: 'Complete Communication Exercise', time: '15m', xp: 20, type: 'communication', completed: false, icon: Activity }
];

const DAILY_PLAN = [
  { time: '09:00', title: 'Coding Practice', duration: '2h', color: 'bg-blue-500' },
  { time: '11:00', title: 'Aptitude', duration: '1h', color: 'bg-purple-500' },
  { time: '13:00', title: 'Lunch Break', duration: '1h', color: 'bg-slate-300' },
  { time: '14:00', title: 'Resume Improvement', duration: '1h', color: 'bg-emerald-500' },
  { time: '16:00', title: 'Mock Interview', duration: '2h', color: 'bg-rose-500' },
  { time: '18:00', title: 'Revision', duration: '1h', color: 'bg-amber-500' },
  { time: '20:00', title: 'Communication Practice', duration: '1h', color: 'bg-indigo-500' }
];

const COMPANIES = [
  { name: 'Google', progress: 80, skills: { coding: 90, resume: 85, interview: 70, projects: 80 }, missing: ['System Design', 'LLD'], color: 'bg-red-500' },
  { name: 'Microsoft', progress: 65, skills: { coding: 75, resume: 80, interview: 60, projects: 70 }, missing: ['Operating System', 'DBMS'], color: 'bg-blue-500' },
  { name: 'Amazon', progress: 72, skills: { coding: 85, resume: 70, interview: 75, projects: 65 }, missing: ['HLD', 'Behavioral'], color: 'bg-amber-500' }
];

const CALENDAR = [
  { day: 'Today', title: 'Coding Challenge', type: 'coding' },
  { day: 'Tomorrow', title: 'Resume Review', type: 'resume' },
  { day: 'Friday', title: 'Mock Interview', type: 'interview' },
  { day: 'Saturday', title: 'Google Assessment', type: 'company' },
  { day: 'Sunday', title: 'Revision', type: 'revision' }
];

const ACHIEVEMENTS = [
  { id: 1, name: '7 Day Streak', icon: '🔥', earned: true },
  { id: 2, name: '30 Coding Problems', icon: '💻', earned: true },
  { id: 3, name: 'Resume Expert', icon: '📄', earned: true },
  { id: 4, name: 'Interview Champion', icon: '🎤', earned: false },
  { id: 5, name: 'Aptitude Master', icon: '🧠', earned: false }
];

const AI_SUGGESTIONS = [
  "How do I prepare for Google in 30 days?",
  "Give me today's study plan.",
  "Explain Dynamic Programming.",
  "Review my resume."
];

// --- Components ---
const ScoreRing = ({ pct, label, size = 100, stroke = 8, color = '#3b82f6', hideLabel = false }) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e2e8f0" strokeWidth={stroke} />
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease' }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-extrabold text-slate-800">{pct}%</span>
        </div>
      </div>
      {!hideLabel && <span className="text-xs font-bold text-slate-500 uppercase">{label}</span>}
    </div>
  );
};

export default function Dashboard() {
  const { user, stats } = useAuth();
  const navigate = useNavigate();
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { role: 'ai', text: 'Hi! I am your AI Career Coach. How can I help you prepare today?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;
    setChatMessages(prev => [...prev, { role: 'user', text }]);
    setChatInput('');
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      setChatMessages(prev => [...prev, { role: 'ai', text: 'This is a simulated AI response based on your query.' }]);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-24 relative">
      
      {/* 1. TOP HERO SECTION */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-8 shadow-xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center lg:text-left">
            <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
              Good Morning, {user?.fullName?.split(' ')[0] || 'User'} 👋
            </h1>
            <p className="text-blue-100 font-medium">Continue your placement journey.</p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-4">
              <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                <p className="text-[10px] uppercase font-bold text-blue-200">Target Company</p>
                <p className="font-extrabold text-sm">{user?.targetCompanies?.[0] || 'Google'}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                <p className="text-[10px] uppercase font-bold text-blue-200">Target Role</p>
                <p className="font-extrabold text-sm">{user?.targetRole || 'Software Engineer'}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                <p className="text-[10px] uppercase font-bold text-blue-200">Current Level</p>
                <p className="font-extrabold text-sm">Level {stats?.level || 1}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                <p className="text-[10px] uppercase font-bold text-blue-200">Current Streak</p>
                <p className="font-extrabold text-sm">🔥 {stats?.streak || 12} Days</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 flex flex-col items-center">
            <p className="text-xs font-bold text-blue-100 uppercase tracking-widest mb-3">Est. Placement Readiness</p>
            <div className="relative w-36 h-36">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="72" cy="72" r="64" stroke="rgba(255,255,255,0.15)" strokeWidth="12" fill="none" />
                <circle cx="72" cy="72" r="64" stroke="#4ade80" strokeWidth="12" fill="none" strokeDasharray="402" strokeDashoffset={402 - ((stats?.overallProgress || 72) / 100) * 402} className="transition-all duration-1000 ease-out" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-extrabold">{stats?.overallProgress || 72}<span className="text-xl">%</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: 2/3 width */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* PLACEMENT READINESS SCORE BREAKDOWN */}
          <Card className="border-slate-100 shadow-sm">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2"><Target className="w-5 h-5 text-blue-500"/> Readiness Breakdown</h2>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-6">
                <ScoreRing pct={stats?.codingScore || 65} label="Coding" color="#3b82f6" size={80} stroke={6} />
                <ScoreRing pct={stats?.aptitudeScore || 78} label="Aptitude" color="#8b5cf6" size={80} stroke={6} />
                <ScoreRing pct={stats?.resumeScore || 85} label="Resume" color="#10b981" size={80} stroke={6} />
                <ScoreRing pct={stats?.communicationScore || 74} label="Communication" color="#f59e0b" size={80} stroke={6} />
                <ScoreRing pct={stats?.interviewScore || 80} label="Mock Interview" color="#ef4444" size={80} stroke={6} />
                <ScoreRing pct={88} label="Projects" color="#06b6d4" size={80} stroke={6} />
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-amber-500 mt-0.5" />
                <div>
                  <p className="text-sm font-extrabold text-amber-800">AI Recommendation</p>
                  <p className="text-xs text-amber-700 font-medium">Improve <strong>Communication</strong> to reach 90% overall placement readiness.</p>
                </div>
              </div>
            </div>
          </Card>

          {/* COMPANY TRACKER */}
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2"><Briefcase className="w-5 h-5 text-purple-500"/> Company Tracker</h2>
            <div className="grid grid-cols-1 gap-4">
              {COMPANIES.map(company => (
                <Card key={company.name} className="border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="p-5">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl ${company.color} flex items-center justify-center text-white font-extrabold shadow-sm`}>
                          {company.name.charAt(0)}
                        </div>
                        <h3 className="font-extrabold text-lg text-slate-800">{company.name}</h3>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-extrabold text-slate-800">{company.progress}%</span>
                      </div>
                    </div>
                    
                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden mb-5">
                      <div className={`h-full rounded-full ${company.color}`} style={{ width: `${company.progress}%` }} />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
                      {Object.entries(company.skills).map(([skill, val]) => (
                        <div key={skill}>
                          <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                            <span>{skill}</span><span>{val}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full rounded-full bg-blue-500" style={{ width: `${val}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between gap-4 border-t border-slate-50 pt-4">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Remaining Skills to Master</p>
                        <div className="flex flex-wrap gap-2">
                          {company.missing.map(m => (
                            <span key={m} className="px-2 py-1 bg-rose-50 text-rose-600 text-[10px] font-bold rounded-md border border-rose-100">{m}</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => navigate('/roadmap')} className="px-4 py-2 bg-slate-50 text-slate-600 text-xs font-bold rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors">View Roadmap</button>
                        <button onClick={() => navigate('/company-hub')} className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-colors">Continue</button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* ANALYTICS & CHARTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ChartContainer title="Weekly Progress" height={250}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={[
                  { day: 'Mon', score: 30 }, { day: 'Tue', score: 45 }, { day: 'Wed', score: 40 },
                  { day: 'Thu', score: 60 }, { day: 'Fri', score: 55 }, { day: 'Sat', score: 75 }, { day: 'Sun', score: 85 }
                ]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="score" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorPv)" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>

            <ChartContainer title="Skill Growth" height={250}>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={[
                  { subject: 'DSA', A: 85, fullMark: 100 },
                  { subject: 'System Design', A: 45, fullMark: 100 },
                  { subject: 'Resume', A: 90, fullMark: 100 },
                  { subject: 'Aptitude', A: 78, fullMark: 100 },
                  { subject: 'Interview', A: 80, fullMark: 100 }
                ]}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11, fontWeight: 600 }} />
                  <Radar name="Score" dataKey="A" stroke="#10b981" strokeWidth={2} fill="#10b981" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>

        </div>

        {/* RIGHT COLUMN: 1/3 width */}
        <div className="space-y-6">
          
          {/* TODAY'S GOALS */}
          <Card className="border-slate-100 shadow-sm" title="Today's Goals">
            <div className="p-5 pt-0 space-y-3">
              {TODAY_GOALS.map(goal => {
                const goalRoute = goal.type === 'coding' ? '/coding' : goal.type === 'aptitude' ? '/aptitude' : goal.type === 'resume' ? '/resume' : goal.type === 'interview' ? '/interview' : '/';
                return (
                  <div key={goal.id} onClick={() => navigate(goalRoute)} className="flex items-start gap-3 group cursor-pointer hover:bg-slate-50 rounded-xl p-2 -mx-2 transition-colors">
                    <div className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${goal.completed ? 'bg-blue-500 border-blue-500' : 'border-slate-300 group-hover:border-blue-400'}`}>
                      {goal.completed && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-semibold transition-colors ${goal.completed ? 'text-slate-400 line-through' : 'text-slate-700 group-hover:text-blue-600'}`}>{goal.title}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3"/> {goal.time}</span>
                        <span className="text-[10px] font-bold text-amber-500 flex items-center gap-1"><Zap className="w-3 h-3"/> +{goal.xp} XP</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-400 mt-1 transition-colors" />
                  </div>
                );
              })}
            </div>
          </Card>

          {/* AI DAILY PLANNER */}
          <Card className="border-purple-200 bg-gradient-to-b from-purple-50 to-white shadow-sm" title="AI Daily Planner">
            <div className="p-5 pt-0 relative before:absolute before:inset-y-0 before:left-7 before:w-0.5 before:bg-slate-200">
              <div className="space-y-4">
                {DAILY_PLAN.map((plan, i) => (
                  <div key={i} className="flex items-center gap-4 relative">
                    <div className="w-10 text-xs font-bold text-slate-400 text-right">{plan.time}</div>
                    <div className={`w-3 h-3 rounded-full border-2 border-white ${plan.color} z-10`} />
                    <div className="flex-1 bg-white border border-slate-100 rounded-xl p-2.5 shadow-sm">
                      <p className="text-xs font-bold text-slate-700">{plan.title}</p>
                      <p className="text-[10px] font-semibold text-slate-400">{plan.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500">Est. Study Time: <strong className="text-slate-800">3 Hours</strong></span>
                <span className="text-xs font-extrabold text-purple-600 bg-purple-100 px-2 py-1 rounded-md">92% Productivity</span>
              </div>
            </div>
          </Card>

          {/* PLACEMENT CALENDAR */}
          <Card className="border-slate-100 shadow-sm" title="Placement Calendar">
            <div className="p-5 pt-0 space-y-3">
              {CALENDAR.map((cal, i) => {
                const calRoute = cal.type === 'coding' ? '/coding' : cal.type === 'resume' ? '/resume' : cal.type === 'interview' ? '/interview' : cal.type === 'company' ? '/company-hub' : '/';
                return (
                  <div key={i} onClick={() => navigate(calRoute)} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50 hover:border-blue-200 hover:bg-blue-50 cursor-pointer transition-all">
                    <div>
                      <p className={`text-xs font-extrabold ${i === 0 ? 'text-blue-600' : 'text-slate-500'} uppercase tracking-wider mb-0.5`}>{cal.day}</p>
                      <p className="text-sm font-bold text-slate-800">{cal.title}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                );
              })}
            </div>
          </Card>

          {/* ACHIEVEMENTS */}
          <Card className="border-slate-100 shadow-sm" title="Achievements">
            <div className="p-5 pt-0 grid grid-cols-3 gap-3">
              {ACHIEVEMENTS.map(ach => (
                <div key={ach.id} className={`flex flex-col items-center justify-center p-3 rounded-xl border ${ach.earned ? 'bg-amber-50 border-amber-100' : 'bg-slate-50 border-slate-100 opacity-50 grayscale'}`}>
                  <span className="text-2xl mb-1">{ach.icon}</span>
                  <span className="text-[9px] font-bold text-center text-slate-600 leading-tight">{ach.name}</span>
                </div>
              ))}
            </div>
          </Card>

        </div>
      </div>



    </div>
  );
}
