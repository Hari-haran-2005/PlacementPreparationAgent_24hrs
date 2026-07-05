import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Map, Sparkles, Target, Trophy, Clock, Search, Briefcase,
  ChevronRight, Calendar, Code, Brain, MessageSquare, FileText,
  Database, Network, BookOpen, Layers, CheckCircle2, Play,
  BarChart, Zap, Award
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import { CircularProgress } from '../components/ProgressBar';
import Button from '../components/Button';

// Dummy data
const COMPANIES = [
  { id: 'google', name: 'Google', type: 'Product Based', abbrev: 'Go', color: 'bg-red-500' },
  { id: 'amazon', name: 'Amazon', type: 'Product Based', abbrev: 'Am', color: 'bg-amber-500' },
  { id: 'microsoft', name: 'Microsoft', type: 'Product Based', abbrev: 'Mi', color: 'bg-blue-500' },
  { id: 'tcs', name: 'TCS', type: 'Service Based', abbrev: 'TC', color: 'bg-indigo-500' },
  { id: 'infosys', name: 'Infosys', type: 'Service Based', abbrev: 'In', color: 'bg-sky-500' },
  { id: 'wipro', name: 'Wipro', type: 'Service Based', abbrev: 'Wi', color: 'bg-emerald-500' },
  { id: 'accenture', name: 'Accenture', type: 'Service Based', abbrev: 'Ac', color: 'bg-purple-500' },
  { id: 'flipkart', name: 'Flipkart', type: 'Product Based', abbrev: 'Fl', color: 'bg-yellow-500' },
  { id: 'paytm', name: 'Paytm', type: 'Startup', abbrev: 'Pa', color: 'bg-cyan-500' },
  { id: 'zomato', name: 'Zomato', type: 'Startup', abbrev: 'Zo', color: 'bg-rose-500' }
];

const ROLES = [
  'Software Engineer', 'Full Stack Developer', 'Backend Developer', 
  'Frontend Developer', 'Data Analyst', 'Data Scientist', 
  'AI/ML Engineer', 'DevOps Engineer'
];

const SKILLS = [
  { name: 'DSA', level: 'Advanced', color: 'blue', progress: 75, icon: Code },
  { name: 'Programming', level: 'Expert', color: 'green', progress: 90, icon: Layers },
  { name: 'Aptitude', level: 'Intermediate', color: 'amber', progress: 50, icon: Brain },
  { name: 'Communication', level: 'Beginner', color: 'red', progress: 20, icon: MessageSquare },
  { name: 'Resume', level: 'Advanced', color: 'blue', progress: 85, icon: FileText },
  { name: 'Projects', level: 'Expert', color: 'green', progress: 95, icon: Briefcase },
  { name: 'System Design', level: 'Intermediate', color: 'amber', progress: 40, icon: Network },
  { name: 'SQL/Databases', level: 'Beginner', color: 'red', progress: 30, icon: Database }
];

const TIMELINE = [
  { week: 1, title: 'Foundation & Basics', focus: 'Data Structures', status: 'Completed', progress: 100, tasks: ['Array & Strings', 'Basic Math Aptitude', 'Resume Draft'] },
  { week: 2, title: 'Core Algorithms', focus: 'Searching & Sorting', status: 'Completed', progress: 100, tasks: ['Binary Search', 'Sorting Algorithms', 'Mock Interview'] },
  { week: 3, title: 'Advanced DSA', focus: 'Trees & Graphs', status: 'Current', progress: 45, tasks: ['Binary Trees', 'Graph Traversal', 'System Design Basics'] },
  { week: 4, title: 'Interview Prep', focus: 'Mock Interviews', status: 'Upcoming', progress: 0, tasks: ['Behavioral Questions', 'Company Specific', 'Final Polish'] }
];

const CHECKLIST = [
  { id: 1, text: 'Solve 2 LeetCode problems (Arrays)', xp: 50, done: true },
  { id: 2, text: 'Complete Aptitude topics (Probability)', xp: 40, done: false },
  { id: 3, text: 'Practice communication for 10 min', xp: 30, done: false },
  { id: 4, text: 'Update resume with new project', xp: 60, done: false },
  { id: 5, text: 'Review system design concept (Load Balancing)', xp: 50, done: false }
];

const RESOURCES = [
  { title: 'DSA Cheat Sheet', type: 'Cheat Sheet', icon: FileText, color: 'text-blue-500' },
  { title: 'System Design Guide', type: 'Article', icon: BookOpen, color: 'text-purple-500' },
  { title: 'Aptitude Formulas', type: 'Formula Sheet', icon: Brain, color: 'text-emerald-500' },
  { title: 'Mock Interview Prep', type: 'YouTube Playlist', icon: Play, color: 'text-red-500' }
];

const Ring = ({ pct, label, size = 120, stroke = 10, color = '#3b82f6' }) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e2e8f0" strokeWidth={stroke} />
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
            strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease' }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-extrabold text-slate-800">{pct}%</span>
        </div>
      </div>
      <span className="text-sm font-bold text-slate-600">{label}</span>
    </div>
  );
};

export default function LearningRoadmap() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedCompany, setSelectedCompany] = useState('google');
  const [selectedRole, setSelectedRole] = useState('Software Engineer');
  const [roadmapGenerated, setRoadmapGenerated] = useState(false);
  
  const filteredCompanies = COMPANIES.filter(c => 
    (filter === 'All' || c.type === filter) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300 pb-20 relative">
      
      {/* 1. HERO BANNER */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-4 max-w-xl">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Welcome back, {user?.fullName?.split(' ')[0] || 'User'}! 🚀
            </h1>
            <p className="text-blue-100 text-lg font-medium">
              "Success is the sum of small efforts, repeated day in and day out."
            </p>
            <div className="flex flex-wrap gap-4 mt-6">
              <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/30">
                <p className="text-xs text-blue-100 font-bold uppercase tracking-wider mb-1">Current Goal</p>
                <p className="text-xl font-extrabold">{selectedRole} at {COMPANIES.find(c=>c.id===selectedCompany)?.name}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/30">
                <p className="text-xs text-blue-100 font-bold uppercase tracking-wider mb-1">Est. Time</p>
                <p className="text-xl font-extrabold">45 Days Left</p>
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <Button variant="secondary" onClick={() => { setRoadmapGenerated(true); setTimeout(() => setRoadmapGenerated(false), 2000); }} className="bg-white text-blue-700 hover:bg-blue-50 font-bold shadow-lg">
                <Sparkles className="w-4 h-4 mr-2" /> {roadmapGenerated ? 'Roadmap Generated!' : 'Generate New Roadmap'}
              </Button>
              <Button variant="outline" onClick={() => navigate('/progress')} className="text-white border-white/50 hover:bg-white/10 font-bold">
                <BarChart className="w-4 h-4 mr-2" /> View Analytics
              </Button>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 shadow-2xl flex flex-col items-center">
            <p className="text-sm font-bold text-blue-100 mb-4 uppercase tracking-widest">Readiness Score</p>
            <div className="relative w-32 h-32">
               <svg className="w-full h-full transform -rotate-90">
                 <circle cx="64" cy="64" r="56" stroke="rgba(255,255,255,0.2)" strokeWidth="12" fill="none" />
                 <circle cx="64" cy="64" r="56" stroke="white" strokeWidth="12" fill="none" strokeDasharray="351.85" strokeDashoffset="98.5" className="transition-all duration-1000 ease-out" />
               </svg>
               <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-4xl font-extrabold">72<span className="text-xl">%</span></span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. DREAM COMPANY SELECTION */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 flex items-center gap-2">
          <Briefcase className="w-6 h-6 text-blue-600" /> Dream Company
        </h2>
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
            {['All', 'Product Based', 'Service Based', 'Startup'].map(t => (
              <button 
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${filter === t ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search companies..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 pt-2 snap-x hide-scrollbar">
          {filteredCompanies.map(c => (
            <div 
              key={c.id}
              onClick={() => setSelectedCompany(c.id)}
              className={`snap-start flex-shrink-0 flex flex-col items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${selectedCompany === c.id ? 'border-blue-500 bg-blue-50 scale-105 shadow-md' : 'border-slate-100 bg-white hover:border-blue-200'}`}
            >
              <div className={`w-14 h-14 rounded-2xl ${c.color} text-white flex items-center justify-center text-xl font-extrabold shadow-sm`}>
                {c.abbrev}
              </div>
              <div className="text-center">
                <p className={`font-bold text-sm ${selectedCompany === c.id ? 'text-blue-700' : 'text-slate-700'}`}>{c.name}</p>
                <p className="text-[10px] text-slate-400 font-medium">{c.type}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TARGET ROLE */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 flex items-center gap-2">
          <Target className="w-6 h-6 text-blue-600" /> Target Role
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
          {ROLES.map(r => (
            <button
              key={r}
              onClick={() => setSelectedRole(r)}
              className={`whitespace-nowrap px-6 py-3 rounded-xl font-bold text-sm transition-all border-2 ${selectedRole === r ? 'border-purple-500 bg-purple-50 text-purple-700 shadow-sm' : 'border-slate-100 bg-white text-slate-600 hover:border-purple-200 hover:bg-slate-50'}`}
            >
              {r}
            </button>
          ))}
        </div>
      </section>

      {/* 7. PROGRESS RINGS */}
      <section className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
        <h2 className="text-xl font-extrabold text-slate-800 mb-8 text-center">Your Learning Pace</h2>
        <div className="flex flex-col md:flex-row justify-around items-center gap-8">
          <Ring pct={68} label="Weekly Progress" color="#8b5cf6" />
          <Ring pct={42} label="Monthly Progress" color="#3b82f6" size={150} stroke={12} />
          <Ring pct={57} label="Overall Completion" color="#10b981" />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: TIMELINE & SKILLS */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* 5. ROADMAP TIMELINE */}
          <section className="space-y-4">
            <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 flex items-center gap-2">
              <Map className="w-6 h-6 text-blue-600" /> Action Plan
            </h2>
            <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-[1.35rem] before:w-0.5 before:bg-slate-200 pl-2">
              {TIMELINE.map((w, i) => {
                const isCompleted = w.status === 'Completed';
                const isCurrent = w.status === 'Current';
                return (
                  <div key={w.week} className="relative pl-10">
                    <div className={`absolute left-0 top-4 w-6 h-6 rounded-full flex items-center justify-center border-4 border-white ${isCompleted ? 'bg-green-500' : isCurrent ? 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'bg-slate-300'}`}>
                      {isCompleted && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </div>
                    <Card className={`transition-all ${isCurrent ? 'border-blue-300 shadow-md ring-1 ring-blue-500/20' : 'border-slate-100 opacity-90'}`}>
                      <div className="p-5">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-1 rounded-md ${isCompleted ? 'bg-green-100 text-green-700' : isCurrent ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
                              Week {w.week}
                            </span>
                            <h3 className="text-lg font-extrabold text-slate-800 mt-2">{w.title}</h3>
                            <p className="text-sm font-semibold text-slate-500">{w.focus}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-2xl font-extrabold text-slate-800">{w.progress}%</span>
                          </div>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
                          <div className={`h-full rounded-full transition-all duration-1000 ${isCompleted ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${w.progress}%` }} />
                        </div>
                        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-50">
                          {w.tasks.map(t => (
                            <span key={t} className="text-xs font-semibold bg-slate-50 text-slate-600 px-3 py-1.5 rounded-lg border border-slate-100">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 4. SKILL ASSESSMENT */}
          <section className="space-y-4">
            <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 flex items-center gap-2">
              <Award className="w-6 h-6 text-blue-600" /> Skill Assessment
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SKILLS.map(s => {
                const colors = {
                  red: 'bg-rose-500 text-rose-700 bg-rose-50 border-rose-200',
                  amber: 'bg-amber-500 text-amber-700 bg-amber-50 border-amber-200',
                  blue: 'bg-blue-500 text-blue-700 bg-blue-50 border-blue-200',
                  green: 'bg-emerald-500 text-emerald-700 bg-emerald-50 border-emerald-200'
                };
                const c = colors[s.color];
                return (
                  <div key={s.name} className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-50 rounded-xl text-slate-600">
                          <s.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-800">{s.name}</h3>
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${c.split(' ').slice(1).join(' ')}`}>
                            {s.level}
                          </span>
                        </div>
                      </div>
                      <span className="font-extrabold text-slate-700">{s.progress}%</span>
                    </div>
                    <div className="space-y-3">
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${c.split(' ')[0]}`} style={{ width: `${s.progress}%` }} />
                      </div>
                      <button onClick={() => s.name === 'DSA' || s.name === 'Programming' ? navigate('/coding') : s.name === 'Aptitude' ? navigate('/aptitude') : s.name === 'Communication' || s.name === 'Resume' ? navigate('/resume') : navigate('/interview')} className="w-full py-2 text-xs font-bold text-slate-600 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors border border-slate-200">
                        Assess Skill →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: SIDEBAR */}
        <div className="space-y-8">
          
          {/* 6. DAILY CHECKLIST */}
          <Card className="border-slate-100 bg-white sticky top-20 shadow-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-500" /> Daily Goals
                </h3>
                <span className="text-xs font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">Today</span>
              </div>
              <div className="space-y-4">
                {CHECKLIST.map(c => (
                  <div key={c.id} className="flex items-start gap-3 group">
                    <div className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 cursor-pointer transition-colors ${c.done ? 'bg-green-500 border-green-500' : 'border-slate-300 group-hover:border-blue-500'}`}>
                      {c.done && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <div>
                      <p className={`text-sm font-semibold transition-colors ${c.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{c.text}</p>
                      <p className="text-[10px] font-bold text-amber-500 flex items-center gap-1 mt-1">
                        <Zap className="w-3 h-3" /> +{c.xp} XP
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-500">Daily Progress</p>
                  <p className="text-lg font-extrabold text-slate-800">1 / 5 Tasks</p>
                </div>
                <div className="w-12 h-12 relative">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="24" cy="24" r="20" stroke="#f1f5f9" strokeWidth="6" fill="none" />
                    <circle cx="24" cy="24" r="20" stroke="#8b5cf6" strokeWidth="6" fill="none" strokeDasharray="125.6" strokeDashoffset="100.48" />
                  </svg>
                </div>
              </div>
            </div>
          </Card>

          {/* 8. AI RECOMMENDATIONS */}
          <Card className="border-blue-200 bg-gradient-to-b from-blue-50 to-white shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white">
              <h3 className="font-extrabold text-sm flex items-center gap-2">
                <Brain className="w-4 h-4" /> AI Recommendations
              </h3>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">Suggested Problems</p>
                <div className="space-y-2">
                  <div className="bg-white p-2 rounded-lg border border-slate-100 text-xs font-semibold text-slate-700 flex justify-between">
                    Two Sum <span className="text-green-500">Easy</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-100 text-xs font-semibold text-slate-700 flex justify-between">
                    LRU Cache <span className="text-amber-500">Medium</span>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-purple-600 uppercase tracking-wider mb-2">Focus Topics</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-1 rounded-md">Dynamic Programming</span>
                  <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-1 rounded-md">Time & Work</span>
                </div>
              </div>
            </div>
          </Card>

          {/* 9. STUDY RESOURCES */}
          <div className="space-y-3">
            <h3 className="font-extrabold text-slate-800 text-sm pl-1">Study Resources</h3>
            <div className="grid grid-cols-2 gap-3">
              {RESOURCES.map(r => (
                <div key={r.title} className="bg-white border border-slate-100 p-3 rounded-xl hover:border-blue-200 hover:shadow-md cursor-pointer transition-all text-center flex flex-col items-center gap-2">
                  <r.icon className={`w-6 h-6 ${r.color}`} />
                  <div>
                    <p className="text-xs font-bold text-slate-800 leading-tight">{r.title}</p>
                    <p className="text-[9px] text-slate-500 mt-0.5">{r.type}</p>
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
