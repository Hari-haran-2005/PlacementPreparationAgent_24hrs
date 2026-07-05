import React, { useState } from 'react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area
} from 'recharts';
import { 
  BarChart3, Calendar, Target, TrendingUp, Award, CheckCircle2,
  Code, Brain, MessageSquare, FileText, LayoutDashboard,
  Zap, Trophy, Medal, Star, Flame, User, Clock, CheckSquare
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import ChartContainer from '../components/ChartContainer';

// --- Dummy Data ---
const skillMatrixData = [
  { subject: 'DSA', A: 65, fullMark: 100 },
  { subject: 'Aptitude', A: 78, fullMark: 100 },
  { subject: 'Communication', A: 74, fullMark: 100 },
  { subject: 'Resume', A: 85, fullMark: 100 },
  { subject: 'Interview', A: 80, fullMark: 100 },
  { subject: 'System Design', A: 45, fullMark: 100 }
];

const weeklyActivityData = [
  { name: 'Mon', coding: 4, aptitude: 2, interview: 0 },
  { name: 'Tue', coding: 3, aptitude: 3, interview: 1 },
  { name: 'Wed', coding: 5, aptitude: 1, interview: 2 },
  { name: 'Thu', coding: 2, aptitude: 4, interview: 0 },
  { name: 'Fri', coding: 6, aptitude: 2, interview: 1 },
  { name: 'Sat', coding: 8, aptitude: 5, interview: 3 },
  { name: 'Sun', coding: 1, aptitude: 1, interview: 0 }
];

const monthlyProgressData = [
  { week: 'Week 1', score: 45 },
  { week: 'Week 2', score: 55 },
  { week: 'Week 3', score: 62 },
  { week: 'Week 4', score: 72 }
];

const ACHIEVEMENTS = [
  { id: 1, name: '7 Day Streak', icon: Flame, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-200', earned: true },
  { id: 2, name: '100 Problems', icon: Zap, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200', earned: true },
  { id: 3, name: 'Interview Expert', icon: Trophy, color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-200', earned: true },
  { id: 4, name: 'Grammar Pro', icon: MessageSquare, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-200', earned: false },
  { id: 5, name: 'Speed Coder', icon: Code, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-200', earned: false },
  { id: 6, name: 'Top 10%', icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50', border: 'border-yellow-200', earned: false }
];

const COMPANIES = [
  { name: 'Google', progress: 58, status: 'Not Yet', color: 'bg-red-500' },
  { name: 'Amazon', progress: 65, status: 'Almost', color: 'bg-amber-500' },
  { name: 'Microsoft', progress: 72, status: 'Ready', color: 'bg-green-500' },
  { name: 'TCS', progress: 88, status: 'Ready', color: 'bg-green-500' },
  { name: 'Infosys', progress: 82, status: 'Ready', color: 'bg-green-500' }
];

const LEADERBOARD = [
  { rank: 1, name: 'Alex Johnson', score: 9500, badge: '🏆' },
  { rank: 2, name: 'Maria Garcia', score: 9200, badge: '🥈' },
  { rank: 3, name: 'David Chen', score: 8800, badge: '🥉' },
  { rank: 4, name: 'You', score: 8400, badge: '🎯', isUser: true },
  { rank: 5, name: 'Sarah Smith', score: 7900, badge: '⭐' }
];

const ScorePill = ({ label, score, colorClass }) => (
  <div className="flex flex-col items-center bg-white/20 backdrop-blur-md rounded-xl p-3 border border-white/30 flex-1 min-w-[80px]">
    <span className={`text-xl font-extrabold ${colorClass || 'text-white'}`}>{score}</span>
    <span className="text-[10px] text-white/80 font-bold uppercase tracking-wider mt-1">{label}</span>
  </div>
);

export default function ProgressDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('Overview');

  // Generate dummy heatmap data
  const heatmapData = Array.from({ length: 12 }, (_, col) => 
    Array.from({ length: 7 }, (_, row) => Math.floor(Math.random() * 5))
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-20">
      
      {/* 1. HEADER TABS */}
      <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        {['Overview', 'Detailed', 'Leaderboard', 'Achievements'].map(t => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-6 py-2.5 text-sm font-bold rounded-xl transition-all whitespace-nowrap ${activeTab === t ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {activeTab === 'Overview' && (
        <div className="space-y-6">
          
          {/* 2. OVERALL SCORE HERO */}
          <div className="bg-gradient-to-r from-slate-900 to-blue-900 rounded-3xl p-8 shadow-xl">
            <div className="flex flex-col md:flex-row items-center gap-8 justify-between">
              <div className="flex items-center gap-6">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="56" stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" />
                    <circle cx="64" cy="64" r="56" stroke="#3b82f6" strokeWidth="12" fill="none" strokeDasharray="351.85" strokeDashoffset="98.5" className="transition-all duration-1000" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <span className="text-4xl font-extrabold">72<span className="text-xl">%</span></span>
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl font-extrabold text-white mb-2">Readiness Score</h2>
                  <p className="text-blue-200 text-sm font-medium">You are in the top 15% of candidates.</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3 flex-1 justify-end">
                <ScorePill label="Resume" score="85" colorClass="text-emerald-400" />
                <ScorePill label="Coding" score="65" colorClass="text-amber-400" />
                <ScorePill label="Aptitude" score="78" colorClass="text-blue-400" />
                <ScorePill label="Interview" score="80" colorClass="text-purple-400" />
                <ScorePill label="Commun." score="74" colorClass="text-pink-400" />
                <ScorePill label="Roadmap" score="45" colorClass="text-rose-400" />
              </div>
            </div>
          </div>

          {/* 3. STATS ROW */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="border-slate-100 bg-white" bodyClassName="p-5 flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><CheckSquare className="w-6 h-6" /></div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Problems Solved</p>
                <p className="text-xl font-extrabold text-slate-800">142</p>
              </div>
            </Card>
            <Card className="border-slate-100 bg-white" bodyClassName="p-5 flex items-center gap-4">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><Flame className="w-6 h-6" /></div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Day Streak</p>
                <p className="text-xl font-extrabold text-slate-800">7</p>
              </div>
            </Card>
            <Card className="border-slate-100 bg-white" bodyClassName="p-5 flex items-center gap-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl"><Zap className="w-6 h-6" /></div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">XP Points</p>
                <p className="text-xl font-extrabold text-slate-800">2,840</p>
              </div>
            </Card>
            <Card className="border-slate-100 bg-white" bodyClassName="p-5 flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><Target className="w-6 h-6" /></div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Current Level</p>
                <p className="text-xl font-extrabold text-slate-800">12</p>
              </div>
            </Card>
          </div>

          {/* 4. CHARTS ROW */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ChartContainer title="Weekly Activity" subtitle="Tasks completed by category" height={300}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyActivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="coding" name="Coding" stackId="a" fill="#3b82f6" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="aptitude" name="Aptitude" stackId="a" fill="#8b5cf6" />
                  <Bar dataKey="interview" name="Interview" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>

            <ChartContainer title="Monthly Progress" subtitle="Overall readiness score trend" height={300}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyProgressData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* 6. RADAR SKILL CHART */}
            <div className="lg:col-span-1">
              <ChartContainer title="Skill Matrix" subtitle="Current proficiency levels" height={320}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillMatrixData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11, fontWeight: 600 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                    <Radar name="Score" dataKey="A" stroke="#3b82f6" strokeWidth={2} fill="#3b82f6" fillOpacity={0.3} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>

            {/* 5. GITHUB-STYLE HEATMAP & 7. COMPANY READINESS */}
            <div className="lg:col-span-2 space-y-6">
              
              <Card className="border-slate-100 bg-white shadow-sm" title="Activity Heatmap">
                <div className="p-6 pt-0 overflow-x-auto">
                  <div className="min-w-[600px]">
                    <div className="flex gap-1 text-[10px] font-bold text-slate-400 mb-2 ml-6">
                      <span className="flex-1">Jan</span><span className="flex-1">Feb</span><span className="flex-1">Mar</span>
                    </div>
                    <div className="flex">
                      <div className="flex flex-col gap-[6px] text-[10px] font-bold text-slate-400 mr-2 mt-1">
                        <span>Mon</span><span>Wed</span><span>Fri</span>
                      </div>
                      <div className="flex gap-1">
                        {heatmapData.map((col, i) => (
                          <div key={i} className="flex flex-col gap-1">
                            {col.map((val, j) => {
                              const colors = ['bg-slate-100', 'bg-emerald-200', 'bg-emerald-300', 'bg-emerald-400', 'bg-emerald-500'];
                              return <div key={j} className={`w-4 h-4 rounded-sm ${colors[val]} hover:ring-2 ring-slate-400 transition-all cursor-pointer`} title={`${val} activities`} />
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-4 text-[10px] font-bold text-slate-400 justify-end">
                      <span>Less</span>
                      <div className="flex gap-1">
                        {['bg-slate-100', 'bg-emerald-200', 'bg-emerald-300', 'bg-emerald-400', 'bg-emerald-500'].map(c => <div key={c} className={`w-3 h-3 rounded-sm ${c}`} />)}
                      </div>
                      <span>More</span>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-slate-100 bg-white shadow-sm" title="Company Readiness">
                <div className="p-6 pt-0 space-y-4">
                  {COMPANIES.map(c => (
                    <div key={c.name} className="flex items-center gap-4">
                      <div className="w-24 text-sm font-bold text-slate-700">{c.name}</div>
                      <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.progress}%` }} />
                      </div>
                      <div className="w-12 text-right text-sm font-extrabold text-slate-700">{c.progress}%</div>
                      <div className={`w-20 text-center text-[10px] font-bold px-2 py-1 rounded-md border ${
                        c.status === 'Ready' ? 'bg-green-50 text-green-700 border-green-200' :
                        c.status === 'Almost' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                        'bg-slate-50 text-slate-500 border-slate-200'
                      }`}>
                        {c.status}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

            </div>
          </div>
        </div>
      )}

      {activeTab === 'Achievements' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {ACHIEVEMENTS.map(a => (
              <div key={a.id} className={`flex flex-col items-center p-6 rounded-2xl border-2 transition-all ${a.earned ? `${a.bg} ${a.border} shadow-sm hover:shadow-md` : 'bg-slate-50 border-slate-100 opacity-60 grayscale'}`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${a.earned ? 'bg-white shadow-sm' : 'bg-slate-200'}`}>
                  <a.icon className={`w-8 h-8 ${a.earned ? a.color : 'text-slate-400'}`} />
                </div>
                <h3 className={`text-sm font-extrabold text-center leading-tight ${a.earned ? 'text-slate-800' : 'text-slate-500'}`}>{a.name}</h3>
                <p className="text-[10px] font-bold text-slate-400 mt-2">{a.earned ? 'Earned' : 'Locked'}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-slate-100 shadow-sm" title="Strong Areas">
              <div className="p-6 pt-0 space-y-3">
                {['Graph Traversal Algorithms', 'React Component Lifecycle', 'Behavioral STAR Method', 'Quantitative Aptitude'].map(s => (
                  <div key={s} className="flex items-center gap-3 bg-emerald-50 border border-emerald-100 p-3 rounded-xl text-sm font-semibold text-emerald-800">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" /> {s}
                  </div>
                ))}
              </div>
            </Card>
            <Card className="border-slate-100 shadow-sm" title="Weak Areas (Focus Needed)">
              <div className="p-6 pt-0 space-y-3">
                {['Dynamic Programming', 'System Design (Caching)', 'Reducing Filler Words', 'Resume Keyword Optimization'].map(w => (
                  <div key={w} className="flex items-center gap-3 bg-rose-50 border border-rose-100 p-3 rounded-xl text-sm font-semibold text-rose-800">
                    <Target className="w-5 h-5 text-rose-500" /> {w}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'Leaderboard' && (
        <Card className="border-slate-100 shadow-sm max-w-3xl mx-auto" title="Global Ranking">
          <div className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <th className="px-6 py-4">Rank</th>
                    <th className="px-6 py-4">Candidate</th>
                    <th className="px-6 py-4">Score</th>
                    <th className="px-6 py-4">Badge</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {LEADERBOARD.map(user => (
                    <tr key={user.rank} className={`transition-colors ${user.isUser ? 'bg-blue-50/50 hover:bg-blue-50' : 'hover:bg-slate-50'}`}>
                      <td className="px-6 py-4">
                        <span className={`font-extrabold ${user.rank <= 3 ? 'text-lg text-slate-800' : 'text-slate-500'}`}>#{user.rank}</span>
                      </td>
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                          {user.name.charAt(0)}
                        </div>
                        <span className={`font-bold ${user.isUser ? 'text-blue-700' : 'text-slate-700'}`}>
                          {user.name} {user.isUser && '(You)'}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-extrabold text-slate-700">{user.score} XP</td>
                      <td className="px-6 py-4 text-2xl">{user.badge}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'Detailed' && (
        <Card className="border-slate-100 shadow-sm max-w-4xl mx-auto" title="Recent Activity Feed">
          <div className="p-6 pt-0 space-y-6">
            {[
              { type: 'Coding', desc: 'Solved "Two Sum" (Easy)', time: '2 hours ago', score: '+15 XP', icon: Code, color: 'text-blue-500 bg-blue-50' },
              { type: 'Interview', desc: 'Completed HR Mock Interview', time: 'Yesterday', score: '85% Score', icon: MessageSquare, color: 'text-purple-500 bg-purple-50' },
              { type: 'Aptitude', desc: 'Quantitative Quiz (Probability)', time: '2 days ago', score: '9/10 Correct', icon: Brain, color: 'text-emerald-500 bg-emerald-50' },
              { type: 'Resume', desc: 'Resume ATS Scan', time: '3 days ago', score: '78% Match', icon: FileText, color: 'text-amber-500 bg-amber-50' },
              { type: 'Achievement', desc: 'Earned "7 Day Streak" Badge', time: '4 days ago', score: '+50 XP', icon: Flame, color: 'text-rose-500 bg-rose-50' }
            ].map((act, i) => (
              <div key={i} className="flex items-start gap-4 relative">
                {i !== 4 && <div className="absolute left-6 top-12 bottom-[-24px] w-0.5 bg-slate-100" />}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 z-10 border-4 border-white ${act.color}`}>
                  <act.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{act.type}</span>
                      <p className="font-bold text-slate-800 mt-1">{act.desc}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-semibold text-slate-400">{act.time}</span>
                      <p className="font-extrabold text-blue-600 mt-1">{act.score}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

    </div>
  );
}
