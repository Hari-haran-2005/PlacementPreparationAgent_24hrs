import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Briefcase, Building, DollarSign, Users, Target, Activity, MapPin, Globe,
  CheckCircle2, Code, Brain, MessageSquare, Shield, Clock, ChevronRight, Bookmark,
  Share2, ArrowLeft, Play, FileText, Monitor, BookOpen, Star, Sparkles, HelpCircle, Quote
} from 'lucide-react';
import Card from '../components/Card';
import ChartContainer from '../components/ChartContainer';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

import { COMPANIES_DATA as COMPANIES } from '../utils/companiesData';

const FILTERS = ['All', 'Product Based', 'Service Based', 'Startup', 'MNC', 'Dream Companies', 'Internship', 'Off Campus'];

const SALARY_GROWTH = [
  { year: 'Y1', pkg: 24 }, { year: 'Y2', pkg: 30 }, { year: 'Y3', pkg: 45 }, { year: 'Y4', pkg: 65 }, { year: 'Y5', pkg: 90 }
];

const HIRING_PROCESS = [
  { step: 'Application', desc: 'Online submission or Referral' },
  { step: 'Resume Screening', desc: 'ATS screening (Target >80% score)' },
  { step: 'Online Assessment', desc: 'Coding (2 Qs) + CS Fundamentals' },
  { step: 'Technical Round 1', desc: 'DSA & Algorithms (Medium/Hard)' },
  { step: 'Technical Round 2', desc: 'System Design & Core Subjects' },
  { step: 'Googlyness / HR', desc: 'Behavioral & Culture Fit' },
  { step: 'Offer', desc: 'Package negotiation' }
];

const SKILLS = [
  { category: 'Programming', items: [{ n: 'C++', v: 90 }, { n: 'Java', v: 85 }, { n: 'Python', v: 75 }] },
  { category: 'Core Subjects', items: [{ n: 'Data Structures', v: 95 }, { n: 'Algorithms', v: 90 }, { n: 'OS', v: 80 }] },
  { category: 'System Design', items: [{ n: 'HLD', v: 70 }, { n: 'LLD', v: 75 }, { n: 'Database', v: 85 }] }
];

const QUESTIONS = [
  { q: 'Find Median from Data Stream', difficulty: 'Hard', freq: 'Very High', tags: ['Heap', 'Design'] },
  { q: 'Longest Valid Parentheses', difficulty: 'Hard', freq: 'High', tags: ['DP', 'Stack'] },
  { q: 'Merge k Sorted Lists', difficulty: 'Hard', freq: 'Very High', tags: ['Linked List', 'Divide & Conquer'] },
  { q: 'LRU Cache', difficulty: 'Medium', freq: 'Extremely High', tags: ['Design', 'Hash Table'] },
  { q: 'Word Search II', difficulty: 'Hard', freq: 'Medium', tags: ['Trie', 'Backtracking'] }
];

const ScoreRing = ({ pct, label, size = 100, stroke = 8, color = '#3b82f6' }) => {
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
      <span className="text-[10px] font-bold text-slate-500 uppercase text-center leading-tight mt-1">{label}</span>
    </div>
  );
};

export default function CompanyHub() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [bookmarked, setBookmarked] = useState({});

  const filtered = COMPANIES.filter(c => 
    (activeFilter === 'All' || c.type === activeFilter || activeFilter === 'Dream Companies') &&
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // === MAIN GRID VIEW ===
  if (!selectedCompany) {
    return (
      <div className="space-y-6 animate-in fade-in duration-300 pb-20">
        
        {/* HEADER */}
        <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 text-white shadow-xl">
          <h1 className="text-3xl font-extrabold mb-2">Dream Company Dashboard</h1>
          <p className="text-indigo-200 font-medium mb-6">Everything you need to crack your dream company.</p>
          
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by company name, role, or skill..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white text-slate-900 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>

          <div className="flex flex-wrap gap-2 mt-6">
            {FILTERS.map(f => (
              <button 
                key={f} 
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors border ${activeFilter === f ? 'bg-white text-indigo-900 border-white' : 'bg-white/10 text-indigo-100 border-white/20 hover:bg-white/20'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* COMPANY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map(company => (
            <div key={company.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all group overflow-hidden flex flex-col">
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl ${company.color} flex items-center justify-center text-white font-extrabold text-xl shadow-md`}>
                      {company.logo}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-lg text-slate-800">{company.name}</h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{company.type}</p>
                    </div>
                  </div>
                  <button onClick={() => setBookmarked(b => ({...b, [company.id]: !b[company.id]}))} className="transition-colors">
                    <Bookmark className={`w-5 h-5 ${bookmarked[company.id] ? 'text-amber-500 fill-amber-500' : 'text-slate-300 hover:text-amber-500'}`} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Package Range</p>
                    <p className="text-sm font-extrabold text-emerald-600">{company.ctc}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Difficulty</p>
                    <p className={`text-sm font-extrabold ${company.difficulty === 'Hard' ? 'text-rose-500' : company.difficulty.includes('Medium') ? 'text-amber-500' : 'text-emerald-500'}`}>{company.difficulty}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Selection Ratio</p>
                    <p className="text-sm font-extrabold text-slate-700">{company.ratio}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Hiring Status</p>
                    <p className="text-sm font-extrabold text-blue-600 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                      {company.status}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-50 border-t border-slate-100 p-4 flex justify-between items-center group-hover:bg-indigo-50 transition-colors">
                <span className="text-xs font-bold text-slate-500 group-hover:text-indigo-600 transition-colors">{company.roles} Open Roles</span>
                <button onClick={() => setSelectedCompany(company)} className="text-xs font-extrabold text-indigo-600 flex items-center gap-1 bg-white px-4 py-2 rounded-lg border border-indigo-100 shadow-sm hover:bg-indigo-600 hover:text-white transition-colors">
                  Prepare Now <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // === DETAILED COMPANY VIEW ===
  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-300 pb-20 relative">
      
      {/* BACK & BANNER */}
      <button onClick={() => setSelectedCompany(null)} className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 mb-2 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className={`rounded-3xl p-8 text-white shadow-xl relative overflow-hidden ${selectedCompany.color}`}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-3xl bg-white flex items-center justify-center text-4xl font-extrabold shadow-2xl" style={{ color: selectedCompany.color.split('-')[1] }}>
              {selectedCompany.logo}
            </div>
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight mb-2">{selectedCompany.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                <span className="flex items-center gap-1"><Globe className="w-4 h-4" /> careers.{selectedCompany.name.toLowerCase()}.com</span>
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Global HQ</span>
                <span className="flex items-center gap-1"><Users className="w-4 h-4" /> 100k+ Employees</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button onClick={() => window.open(`https://careers.${selectedCompany.name.toLowerCase().replace(/\s+/g,'')}.com`, '_blank')} className="flex-1 md:flex-none px-6 py-3 bg-white text-slate-900 font-extrabold rounded-xl shadow-lg hover:scale-105 transition-transform flex items-center justify-center gap-2">
              Apply Now
            </button>
            <button onClick={() => setBookmarked(b => ({...b, [selectedCompany.id]: !b[selectedCompany.id]}))} className="px-4 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl transition-colors border border-white/20">
              <Bookmark className={`w-5 h-5 ${bookmarked[selectedCompany?.id] ? 'text-amber-400 fill-amber-400' : 'text-white'}`} />
            </button>
            <button onClick={() => { navigator.clipboard.writeText(window.location.href); alert('Link copied!'); }} className="px-4 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl transition-colors border border-white/20">
              <Share2 className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: 2/3 */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* OVERVIEW & READINESS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-slate-100 shadow-sm" title="Company Overview">
              <div className="p-5 pt-0 text-sm text-slate-600 font-medium space-y-4">
                <p>{selectedCompany.overview}</p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div><p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Industry</p><p className="font-bold text-slate-800">{selectedCompany.industry}</p></div>
                  <div><p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Founded</p><p className="font-bold text-slate-800">{selectedCompany.founded}</p></div>
                  <div><p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Key Tech</p><p className="font-bold text-slate-800">{selectedCompany.keyTech}</p></div>
                  <div><p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Work Culture</p><p className="font-bold text-slate-800">{selectedCompany.culture}</p></div>
                </div>
              </div>
            </Card>

            <Card className="border-slate-100 shadow-sm" title="Eligibility & Criteria">
              <div className="p-5 pt-0 flex flex-col justify-center h-full space-y-4">
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <p className="text-sm font-semibold text-indigo-900 leading-relaxed">{selectedCompany.eligibility}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <div className="bg-slate-50 p-3 rounded-lg text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Backlogs</p>
                    <p className="text-xs font-extrabold text-slate-800">0 Active</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Gap</p>
                    <p className="text-xs font-extrabold text-slate-800">Max 1 Year</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* PREPARATION TIPS */}
          <Card className="border-slate-100 shadow-sm">
            <div className="p-6">
              <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2 mb-4"><Brain className="w-5 h-5 text-emerald-500" /> Preparation Strategy & Tips</h2>
              <ul className="space-y-3">
                {selectedCompany.prepTips?.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm font-medium text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold shrink-0">{idx + 1}</span>
                    <span className="pt-0.5">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          {/* MOST ASKED QUESTIONS */}
          <Card className="border-slate-100 shadow-sm">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2"><Code className="w-5 h-5 text-indigo-500" /> Most Asked Questions</h2>
                <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
                  {['Coding', 'System Design', 'HR'].map((t, i) => (
                    <button key={t} className={`px-3 py-1.5 text-[10px] font-bold rounded-md ${i === 0 ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'}`}>{t}</button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {selectedCompany.questions?.map((q, i) => (
                  <div key={i} className="group p-4 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md transition-all flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">{q.q}</h3>
                      <div className="flex flex-wrap gap-2">
                        <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-sm ${q.difficulty === 'Hard' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>{q.difficulty}</span>
                        <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-sm bg-blue-50 text-blue-600">{q.freq} Frequency</span>
                        {q.tags.map(t => <span key={t} className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-sm border border-slate-200 text-slate-500">{t}</span>)}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => navigate('/coding')} title="Open in Coding Arena" className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 flex items-center justify-center transition-colors">
                        <Monitor className="w-4 h-4" />
                      </button>
                      <button onClick={() => navigate('/coding')} className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-colors hidden sm:block">
                        Solve
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('/coding')} className="w-full mt-4 py-3 bg-slate-50 text-slate-600 text-xs font-extrabold rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                View All Questions in Coding Arena →
              </button>
            </div>
          </Card>

          {/* INTERVIEW EXPERIENCES */}
          <Card className="border-slate-100 shadow-sm">
            <div className="p-6">
              <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2 mb-4"><MessageSquare className="w-5 h-5 text-purple-500" /> Recent Interview Experiences</h2>
              <div className="space-y-4">
                {selectedCompany.interviewExp?.map((exp, idx) => (
                  <div key={idx} className="bg-purple-50/50 border border-purple-100 p-4 rounded-2xl relative">
                    <Quote className="absolute top-4 left-4 w-8 h-8 text-purple-200 opacity-50" />
                    <p className="text-sm font-semibold text-slate-700 relative z-10 pl-10 italic">
                      {exp}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* FAQS */}
          <Card className="border-slate-100 shadow-sm">
            <div className="p-6">
              <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2 mb-4"><HelpCircle className="w-5 h-5 text-rose-500" /> Frequently Asked Questions</h2>
              <div className="space-y-3">
                {selectedCompany.faqs?.map((faq, idx) => (
                  <div key={idx} className="border border-slate-100 rounded-xl p-4">
                    <h4 className="text-sm font-bold text-slate-800 mb-2">{faq.q}</h4>
                    <p className="text-xs font-medium text-slate-500">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

        </div>

        {/* RIGHT COLUMN: 1/3 */}
        <div className="space-y-6">
          
          {/* HIRING PROCESS */}
          <Card className="border-slate-100 shadow-sm" title="Hiring Process">
            <div className="p-5 pt-0">
              <div className="relative before:absolute before:inset-y-0 before:left-3.5 before:w-0.5 before:bg-slate-100">
                {selectedCompany.rounds?.map((round, i) => (
                  <div key={i} className="flex gap-4 mb-4 relative z-10">
                    <div className="w-7 h-7 rounded-full bg-slate-50 border-2 border-slate-200 flex items-center justify-center flex-shrink-0 text-[10px] font-extrabold text-slate-500 bg-white">
                      {i + 1}
                    </div>
                    <div className="pt-1">
                      <p className="text-xs font-extrabold text-slate-800 leading-tight">Round {i + 1}</p>
                      <p className="text-[10px] font-semibold text-slate-500 mt-0.5">{round}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* IMPORTANT TOPICS */}
          <Card className="border-slate-100 shadow-sm" title="Important Topics Focus">
            <div className="p-5 pt-0 space-y-5">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Coding / DSA Focus</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCompany.importantDsa?.map((topic, i) => (
                    <span key={i} className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg border border-blue-100">{topic}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Aptitude Focus</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCompany.importantAptitude?.map((topic, i) => (
                    <span key={i} className="px-2.5 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded-lg border border-amber-100">{topic}</span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <button onClick={() => navigate('/aptitude')} className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold rounded-xl transition-colors">
                  Take Mock Assessment →
                </button>
              </div>
            </div>
          </Card>

          {/* PACKAGE DETAILS */}
          <Card className="border-slate-100 shadow-sm" title="Salary & Compensation">
            <div className="p-5 pt-0 space-y-4">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-4 text-white shadow-md">
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-100 mb-1">Average SDE-1 Package</p>
                <p className="text-2xl font-extrabold">{selectedCompany.ctc} <span className="text-xs font-medium opacity-80">/ year</span></p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Base Pay</p>
                  <p className="text-sm font-extrabold text-slate-800">{selectedCompany.basePay}</p>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Stock/RSU (4yr)</p>
                  <p className="text-sm font-extrabold text-slate-800">{selectedCompany.rsu}</p>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Signing Bonus</p>
                  <p className="text-sm font-extrabold text-slate-800">{selectedCompany.signingBonus}</p>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Intern Stipend</p>
                  <p className="text-sm font-extrabold text-slate-800">{selectedCompany.internStipend}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* REQUIRED SKILLS */}
          <Card className="border-slate-100 shadow-sm" title="Skill Requirements">
            <div className="p-5 pt-0 space-y-4">
              {selectedCompany.skills?.map((s, i) => (
                <div key={i}>
                  <p className="text-xs font-bold text-slate-800 mb-2">{s.category}</p>
                  <div className="space-y-2">
                    {s.items.map(item => (
                      <div key={item.n}>
                        <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-1">
                          <span>{item.n}</span><span>{item.v}% Required</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-indigo-500" style={{ width: `${item.v}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

        </div>
      </div>

      {/* FLOATING AI ASSISTANT FOR COMPANY */}
      <div className="fixed bottom-8 right-8 z-50">
        <button onClick={() => navigate('/interview')} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:scale-105 transition-transform">
          <Sparkles className="w-5 h-5 animate-pulse" />
          <span className="font-extrabold text-sm">Ask AI Coach about {selectedCompany.name}</span>
        </button>
      </div>

    </div>
  );
}
