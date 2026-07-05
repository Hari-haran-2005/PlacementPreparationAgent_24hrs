import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, Video, Users, CheckCircle2, AlertCircle, PlayCircle, Clock, 
  BarChart, Activity, Sparkles, MessageSquare, Briefcase, FileText, Calendar,
  ArrowLeft, ArrowRight, Play, Check, Send, AlertTriangle, ChevronDown, Bookmark, Search
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { InterviewService } from '../services/api';
import { HR_QUESTIONS, TECHNICAL_QUESTIONS } from '../utils/interviewQuestions';

// Stats fallbacks
const PERFORMANCE_HISTORY = [
  { name: 'Mock 1', score: 65 }, { name: 'Mock 2', score: 72 }, 
  { name: 'Mock 3', score: 78 }, { name: 'Mock 4', score: 85 }
];

const SKILL_DATA = [
  { subject: 'Communication', A: 85, fullMark: 100 },
  { subject: 'Technical', A: 75, fullMark: 100 },
  { subject: 'Confidence', A: 90, fullMark: 100 },
  { subject: 'Problem Solving', A: 80, fullMark: 100 },
  { subject: 'Culture Fit', A: 88, fullMark: 100 },
];

export default function MockInterview() {
  const { user, updateInterviewScore, addActivity } = useAuth();
  
  // State variables
  const [view, setView] = useState('overview'); // overview, select-role, active-session, feedback
  const [roles, setRoles] = useState([]);
  const [selectedRoleId, setSelectedRoleId] = useState('');
  const [sessionData, setSessionData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackResult, setFeedbackResult] = useState(null);
  const [pastInterviews, setPastInterviews] = useState([]);
  
  const [subTab, setSubTab] = useState('simulator'); // simulator, hr-bank, tech-bank
  const [hrSearch, setHrSearch] = useState('');
  const [hrCategory, setHrCategory] = useState('All');
  const [hrPage, setHrPage] = useState(1);
  const [bookmarkedHrs, setBookmarkedHrs] = useState([]);
  const [completedHrs, setCompletedHrs] = useState([]);
  
  const [expandedHrIndex, setExpandedHrIndex] = useState(null);
  const [selectedTechCat, setSelectedTechCat] = useState('Java');
  const [techSearch, setTechSearch] = useState('');
  const [bookmarkedTechs, setBookmarkedTechs] = useState([]);
  const [completedTechs, setCompletedTechs] = useState([]);
  const [expandedTechIndex, setExpandedTechIndex] = useState(null);

  // AI Interview Simulator Configuration States
  const [interviewType, setInterviewType] = useState('HR'); // HR, Technical, Company
  const [difficulty, setDifficulty] = useState('Medium'); // Easy, Medium, Hard
  const [selectedCompany, setSelectedCompany] = useState('Google'); // Google, Amazon, Microsoft, TCS, Infosys, Zoho
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes (300 seconds)
  const timerRef = useRef(null);

  // Load configuration
  useEffect(() => {
    InterviewService.getRoles().then(res => setRoles(res)).catch(() => {});
    InterviewService.getHistory().then(res => setPastInterviews(res)).catch(() => {});
  }, [view]);

  // Timer Tick Mechanism
  useEffect(() => {
    if (view === 'active-session' && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            // Auto submit answer on timeout
            handleAnswerSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [view, timeLeft, currentQuestionIndex]);

  const handleStartInterview = async (roleId) => {
    setSelectedRoleId(roleId);
    setView('active-session');
    setCurrentQuestionIndex(0);
    setUserAnswer('');
    setTimeLeft(300); // Reset timer
    
    try {
      const data = await InterviewService.startSession(roleId);
      setSessionData({
        ...data,
        roleName: `${interviewType} Interview (${difficulty}) - ${interviewType === 'Company' ? selectedCompany : (roles.find(r => r.id === roleId)?.name || 'Software Engineer')}`
      });
    } catch (err) {
      console.error("Failed to start session, fallback to configured questions", err);
      let customQuestions = [];
      if (interviewType === 'HR') {
        customQuestions = [
          { id: 1, text: "Tell me about yourself. What motivated you to choose this field?" },
          { id: 2, text: "Where do you see yourself in five years, and how do you plan to achieve this goal?" },
          { id: 3, text: "Describe a conflict you had with a team member and how you resolved it." }
        ];
      } else if (interviewType === 'Technical') {
        customQuestions = [
          { id: 1, text: "What is a closure in JavaScript, and what are some common use cases for it?" },
          { id: 2, text: "Explain the ACID properties in database transactions with real-world examples." },
          { id: 3, text: "Describe the differences between vertical scaling and horizontal scaling in cloud infrastructure." }
        ];
      } else {
        customQuestions = [
          { id: 1, text: `Welcome to the ${selectedCompany} simulation. Why do you want to join ${selectedCompany}?` },
          { id: 2, text: `Explain how you would optimize page load times for ${selectedCompany}'s web applications.` },
          { id: 3, text: "Discuss a challenging technical problem you solved recently and its business impact." }
        ];
      }

      setSessionData({
        sessionId: "mock-sess-id",
        roleName: `${interviewType} (${difficulty}) - ${interviewType === 'Company' ? selectedCompany : (roles.find(r => r.id === roleId)?.name || 'Software Engineer')}`,
        questions: customQuestions
      });
    }
  };

  const handleAnswerSubmit = async () => {
    if (!userAnswer.trim()) return;
    setIsSubmitting(true);
    const question = sessionData.questions[currentQuestionIndex];
    try {
      const res = await InterviewService.submitAnswer(sessionData.sessionId, question.id, userAnswer);
      
      // Update local storage / stats
      updateInterviewScore(res.score);
      addActivity({ type: 'interview', title: `AI Mock Interview: ${sessionData.roleName}`, status: 'Completed', score: `${res.score}%` });
      
      setFeedbackResult(res);
      setView('feedback');
    } catch (err) {
      console.error("Failed to evaluate answer", err);
      setView('overview');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < sessionData.questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setUserAnswer('');
      setView('active-session');
      setFeedbackResult(null);
    } else {
      setView('overview');
    }
  };

  if (view === 'select-role') {
    return (
      <div className="max-w-3xl mx-auto space-y-6 font-sans pb-20 animate-in fade-in slide-in-from-bottom-4 text-left">
        <div className="flex items-center gap-3">
          <button onClick={() => setView('overview')} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-500" />
          </button>
          <h2 className="text-xl font-extrabold text-slate-800">Setup AI Interview Simulator</h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="space-y-1.5 pb-4 border-b border-slate-100">
            <h3 className="text-base font-extrabold text-slate-800">Welcome to PrepAgent Simulator</h3>
            <p className="text-xs text-slate-400 font-medium">Configure your simulated interview round parameters to get realistic evaluations.</p>
          </div>

          {/* 1. Choose Interview Type */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Choose Interview Type</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { type: 'HR', desc: 'HR & Behavioral', icon: Users },
                { type: 'Technical', desc: 'Technical & CS Core', icon: Briefcase },
                { type: 'Company', desc: 'Company Specific', icon: Award }
              ].map(opt => (
                <button
                  key={opt.type}
                  onClick={() => setInterviewType(opt.type)}
                  className={`p-4 rounded-2xl border-2 transition-all text-center flex flex-col items-center justify-center gap-2 ${
                    interviewType === opt.type 
                      ? 'bg-blue-50 border-blue-600 text-blue-700' 
                      : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-800'
                  }`}
                >
                  <opt.icon className="w-5 h-5" />
                  <span className="text-xs font-extrabold">{opt.type}</span>
                  <span className="text-[10px] opacity-80 font-medium">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Choose Difficulty */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Choose Difficulty</label>
            <div className="grid grid-cols-3 gap-3">
              {['Easy', 'Medium', 'Hard'].map(d => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`py-3 rounded-2xl border-2 transition-all text-center font-extrabold text-xs ${
                    difficulty === d 
                      ? 'bg-blue-50 border-blue-600 text-blue-700' 
                      : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Conditional target selectors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {interviewType !== 'Company' ? (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Target Role</label>
                <select
                  value={selectedRoleId}
                  onChange={e => setSelectedRoleId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                  <option value="">-- Choose Role --</option>
                  {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Target Company</label>
                <select
                  value={selectedCompany}
                  onChange={e => setSelectedCompany(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                  {['Google', 'Amazon', 'Microsoft', 'TCS', 'Infosys', 'Zoho'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Timer select */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Interview Timer</label>
              <select
                value={timeLeft / 60}
                onChange={e => setTimeLeft(Number(e.target.value) * 60)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              >
                <option value="5">5 Minutes</option>
                <option value="10">10 Minutes</option>
                <option value="15">15 Minutes</option>
              </select>
            </div>
          </div>

          {/* Action button */}
          <button
            onClick={() => handleStartInterview(selectedRoleId || 'software-engineer')}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-sm rounded-2xl shadow-lg hover:shadow-blue-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 mt-4"
          >
            Begin Simulated Session <Play className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>
    );
  }

  if (view === 'active-session' && sessionData) {
    const question = sessionData.questions[currentQuestionIndex];
    return (
      <div className="max-w-3xl mx-auto space-y-6 font-sans pb-20 animate-in zoom-in duration-300">
        <div className="bg-white border border-slate-200 rounded-3xl shadow-lg p-8">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold rounded-lg uppercase tracking-wider">
                Question {currentQuestionIndex + 1} of {sessionData.questions.length}
              </span>
              <span className="text-xs text-slate-400 font-bold">• {sessionData.roleName}</span>
            </div>
            <div className={`flex items-center gap-1.5 text-xs font-bold ${timeLeft <= 60 ? 'text-red-500 animate-pulse font-extrabold' : 'text-slate-500'}`}>
              <Clock className={`w-4 h-4 ${timeLeft <= 60 ? 'text-red-500' : 'text-slate-400'}`} />
              <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
            </div>
          </div>

          <h3 className="text-lg font-extrabold text-slate-800 mb-6 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
            {question?.text}
          </h3>

          <div className="space-y-4">
            <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest">Type your response below</label>
            <textarea
              value={userAnswer}
              onChange={e => setUserAnswer(e.target.value)}
              placeholder="Structure your answer using the STAR method (Situation, Task, Action, Result)..."
              className="w-full h-44 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/40 resize-none font-medium text-slate-700"
            />
          </div>

          <div className="flex justify-between items-center mt-8">
            <button 
              onClick={() => setView('overview')} 
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl text-xs transition-colors"
            >
              Exit Interview
            </button>
            <button
              onClick={handleAnswerSubmit}
              disabled={isSubmitting || !userAnswer.trim()}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-extrabold rounded-xl text-xs transition-all shadow-md shadow-blue-500/20 flex items-center gap-1.5"
            >
              {isSubmitting ? 'Evaluating answer...' : 'Submit Answer'}
              {!isSubmitting && <Send className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'feedback' && feedbackResult) {
    return (
      <div className="max-w-3xl mx-auto space-y-6 font-sans pb-20 animate-in slide-in-from-bottom-8 duration-500">
        <div className="bg-white border border-slate-200 rounded-3xl shadow-lg p-8">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-800 text-lg">AI Answer Evaluation</h3>
              <p className="text-xs text-slate-400 font-medium">NLP assessment of communication & metrics</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Technical Score', val: feedbackResult.score, color: 'text-indigo-600', bg: 'bg-indigo-50' },
              { label: 'Relevance', val: feedbackResult.metrics?.relevance || 80, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Grammar Accuracy', val: feedbackResult.metrics?.grammar || 85, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Speaking Clarity', val: feedbackResult.metrics?.clarity || 78, color: 'text-pink-600', bg: 'bg-pink-50' }
            ].map(m => (
              <div key={m.label} className={`p-4 rounded-2xl ${m.bg} border border-slate-100 text-center`}>
                <div className={`text-2xl font-extrabold ${m.color}`}>{m.val}%</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase mt-1 leading-tight">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-4 mb-8">
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">AI Feedback</h4>
              <p className="text-sm font-semibold text-slate-700 leading-relaxed">{feedbackResult.feedback}</p>
            </div>

            <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
              <h4 className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2 flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> Suggestions to Improve</h4>
              <p className="text-sm font-semibold text-amber-700 leading-relaxed">{feedbackResult.suggestions}</p>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button 
              onClick={() => setView('overview')} 
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl text-xs transition-colors"
            >
              Exit to Dashboard
            </button>
            <button
              onClick={handleNextQuestion}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs transition-all shadow-md shadow-blue-500/20 flex items-center gap-1.5"
            >
              {currentQuestionIndex + 1 < sessionData.questions.length ? 'Next Question' : 'Finish Interview'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Filter HR questions based on search query & category
  const filteredHr = HR_QUESTIONS.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(hrSearch.toLowerCase()) ||
                          q.category.toLowerCase().includes(hrSearch.toLowerCase()) ||
                          (q.commonMistakes && q.commonMistakes.toLowerCase().includes(hrSearch.toLowerCase()));
    const matchesCategory = hrCategory === 'All' || q.category === hrCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6 font-sans pb-20">
      
      {/* HERO BANNER */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-200 text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5" /> AI Interview Simulator Active
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
              AI Interview Coach & Q&A
            </h1>
            <p className="text-blue-100 font-medium text-sm max-w-xl leading-relaxed mb-8">
              Practice mock simulations or browse our database of 100+ HR questions and categorized technical questions with expected answers and tips.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setView('select-role')}
                className="px-8 py-3.5 bg-white text-blue-900 font-extrabold rounded-xl hover:scale-105 transition-transform shadow-lg shadow-black/10 flex items-center gap-2"
              >
                <Video className="w-5 h-5" /> Start AI Interview
              </button>
            </div>
          </div>

          {/* Mini Stats Card inside Hero */}
          <div className="w-full md:w-72 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
            <h3 className="text-xs font-bold text-blue-200 uppercase tracking-wider mb-2">Overall Interview Score</h3>
            <div className="text-5xl font-extrabold text-white mb-2">82<span className="text-xl text-blue-300">/100</span></div>
            <div className="text-xs font-medium text-emerald-300 flex items-center gap-1">
              <Activity className="w-3.5 h-3.5" /> Top 15% of candidates
            </div>
          </div>
        </div>
      </div>

      {/* SUB-TABS NAVIGATION */}
      <div className="flex gap-4 border-b border-slate-200 pb-2">
        <button 
          onClick={() => setSubTab('simulator')} 
          className={`px-4 py-2.5 font-extrabold text-sm border-b-2 transition-all ${subTab === 'simulator' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          AI Interview Simulator
        </button>
        <button 
          onClick={() => setSubTab('hr-bank')} 
          className={`px-4 py-2.5 font-extrabold text-sm border-b-2 transition-all ${subTab === 'hr-bank' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          HR Questions (100+)
        </button>
        <button 
          onClick={() => setSubTab('tech-bank')} 
          className={`px-4 py-2.5 font-extrabold text-sm border-b-2 transition-all ${subTab === 'tech-bank' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Technical Q&A
        </button>
      </div>

      {/* SUB-TAB CONTENTS */}
      {subTab === 'simulator' && (
        <div className="space-y-6">
          {/* METRICS ROW */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: 'Communication Score', val: 85, icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Technical Score', val: 75, icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Confidence Score', val: 90, icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50' },
              { label: 'Total Mock Hours', val: '12h', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' }
            ].map(m => (
              <div key={m.label} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4 shadow-sm">
                <div className={`p-3 rounded-xl ${m.bg}`}><m.icon className={`w-5 h-5 ${m.color}`} /></div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-800">{m.val}{typeof m.val === 'number' ? '%' : ''}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{m.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT COL: CHARTS */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                    <BarChart className="w-4 h-4 text-blue-500" /> Performance History
                  </h2>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={PERFORMANCE_HISTORY}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Line type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6, stroke: '#2563EB', strokeWidth: 2, fill: '#fff' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h2 className="text-sm font-extrabold text-slate-800 mb-6 flex items-center gap-2">
                  <Mic className="w-4 h-4 text-emerald-500" /> Voice & Communication Analysis
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Speaking Rate</p>
                    <p className="text-lg font-extrabold text-slate-800">145 <span className="text-xs text-slate-500 font-medium">wpm</span></p>
                    <p className="text-[10px] text-emerald-600 font-bold mt-1">Optimal Range (130-160)</p>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Filler Words</p>
                    <p className="text-lg font-extrabold text-slate-800">1.2 <span className="text-xs text-slate-500 font-medium">per min</span></p>
                    <p className="text-[10px] text-amber-600 font-bold mt-1">Slightly High (Target &lt;1)</p>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Energy Level</p>
                    <p className="text-lg font-extrabold text-slate-800">High</p>
                    <p className="text-[10px] text-emerald-600 font-bold mt-1">Engaging tone detected</p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COL: RADAR & HISTORY */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm h-80 flex flex-col">
                <h2 className="text-sm font-extrabold text-slate-800 mb-2">Skill Radar</h2>
                <div className="flex-1 -mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="65%" data={SKILL_DATA}>
                      <PolarGrid stroke="#e2e8f0" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }} />
                      <Radar name="Score" dataKey="A" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.4} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-extrabold text-slate-800">Past Interviews</h2>
                </div>
                
                <div className="space-y-3">
                  {(pastInterviews.length > 0 ? pastInterviews.slice(0, 3) : [
                    { role: 'Frontend Developer', company: 'Microsoft Mock', date: 'Oct 12, 2023', score: 85, duration: '45 mins' },
                    { role: 'Software Engineer', company: 'Google Mock', date: 'Oct 05, 2023', score: 78, duration: '60 mins' }
                  ]).map((interview, i) => (
                    <div key={i} className="p-3 border border-slate-100 rounded-xl hover:border-blue-200 hover:shadow-sm transition-all group cursor-pointer text-left">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{interview.role}</h4>
                          <p className="text-[10px] text-slate-500 font-medium">{interview.company} • {interview.date}</p>
                        </div>
                        <div className="px-2 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-extrabold rounded-lg">
                          {interview.score}%
                        </div>
                      </div>
                      <button className="w-full py-1.5 mt-2 bg-slate-50 hover:bg-slate-100 text-[10px] font-bold text-slate-600 rounded-lg transition-colors flex items-center justify-center gap-1">
                        <FileText className="w-3 h-3" /> View Detailed Report
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'hr-bank' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6 text-left">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-800">100+ HR Interview Q&A Bank</h2>
              <p className="text-xs text-slate-500 font-medium mt-1">Review top standard questions, answers, and strategies categorized by behavior.</p>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search questions or mistakes..." 
                value={hrSearch}
                onChange={e => { setHrSearch(e.target.value); setHrPage(1); }}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
            </div>
          </div>

          {/* Category Filter Horizontal Scrolling Bar */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {['All', 'Tell me about yourself & Background', 'Strengths & Talent', 'Weaknesses & Areas of Growth', 'Leadership & Initiative', 'Conflict Resolution', 'Working Under Pressure & Adaptability', 'Failure & Retrospectives', 'Career Goals & Motivation', 'Culture Fit & Ethics', 'Scenario-based STAR Challenges'].map(cat => (
              <button
                key={cat}
                onClick={() => { setHrCategory(cat); setHrPage(1); setExpandedHrIndex(null); }}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  hrCategory === cat 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm' 
                    : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                }`}
              >
                {cat === 'All' ? 'All Categories' : cat.split(' & ')[0]}
              </button>
            ))}
          </div>

          {/* Question List */}
          <div className="space-y-4">
            {(() => {
              const HR_PER_PAGE = 8;
              const totalHrPages = Math.ceil(filteredHr.length / HR_PER_PAGE);
              const paginatedHr = filteredHr.slice((hrPage - 1) * HR_PER_PAGE, hrPage * HR_PER_PAGE);

              if (paginatedHr.length === 0) {
                return (
                  <div className="text-center py-12 text-slate-400 font-medium text-xs">No HR questions found matching your criteria.</div>
                );
              }

              return (
                <>
                  <div className="space-y-3">
                    {paginatedHr.map((q) => {
                      const isBookmarked = bookmarkedHrs.includes(q.id);
                      const isCompleted = completedHrs.includes(q.id);
                      const isExpanded = expandedHrIndex === q.id;

                      return (
                        <div key={q.id} className="border border-slate-100 rounded-2xl hover:border-blue-200 transition-colors bg-white">
                          <div className="px-5 py-4 flex justify-between items-start gap-4">
                            <div className="flex-1 cursor-pointer" onClick={() => setExpandedHrIndex(isExpanded ? null : q.id)}>
                              <div className="flex flex-wrap gap-2 items-center">
                                <span className="text-[9px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">{q.category}</span>
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                                  q.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700' :
                                  q.difficulty === 'Medium' ? 'bg-amber-50 text-amber-700' :
                                  'bg-rose-50 text-rose-700'
                                }`}>{q.difficulty}</span>
                                <span className="text-[9px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded">{q.expectedTime}</span>
                              </div>
                              <h3 className="font-extrabold text-slate-800 text-sm mt-2">{q.question}</h3>
                            </div>
                            
                            {/* Action Buttons: Bookmark & Mark Complete */}
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              <button 
                                onClick={() => {
                                  setBookmarkedHrs(prev => 
                                    prev.includes(q.id) ? prev.filter(id => id !== q.id) : [...prev, q.id]
                                  );
                                }}
                                className={`p-2 rounded-xl transition-colors ${
                                  isBookmarked ? 'bg-blue-50 text-blue-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                                }`}
                                title="Bookmark Question"
                              >
                                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                              </button>
                              <button 
                                onClick={() => {
                                  setCompletedHrs(prev => 
                                    prev.includes(q.id) ? prev.filter(id => id !== q.id) : [...prev, q.id]
                                  );
                                }}
                                className={`p-2 rounded-xl transition-colors ${
                                  isCompleted ? 'bg-green-50 text-green-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                                }`}
                                title="Mark Complete"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => setExpandedHrIndex(isExpanded ? null : q.id)}
                                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl"
                              >
                                <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                              </button>
                            </div>
                          </div>
                          
                          {isExpanded && (
                            <div className="px-5 pb-5 border-t border-slate-50 pt-4 bg-slate-50/50 space-y-4 rounded-b-2xl animate-in slide-in-from-top-2">
                              <div>
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Sample Answer</p>
                                <p className="text-xs font-medium text-slate-700 leading-relaxed bg-white p-3.5 rounded-xl border border-slate-100">{q.answer}</p>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-amber-50/50 border border-amber-100 p-3.5 rounded-xl flex gap-2">
                                  <Sparkles className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                                  <div>
                                    <p className="text-[10px] font-bold text-amber-800 uppercase tracking-widest">AI Coach Tip</p>
                                    <p className="text-xs font-medium text-amber-700 mt-0.5">{q.tip}</p>
                                  </div>
                                </div>
                                <div className="bg-rose-50/50 border border-rose-100 p-3.5 rounded-xl flex gap-2">
                                  <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                                  <div>
                                    <p className="text-[10px] font-bold text-rose-800 uppercase tracking-widest font-extrabold">Common Mistakes</p>
                                    <p className="text-xs font-medium text-rose-700 mt-0.5">{q.commonMistakes}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Pagination Controls */}
                  {totalHrPages > 1 && (
                    <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-6">
                      <span className="text-xs font-bold text-slate-400">
                        Page {hrPage} of {totalHrPages} ({filteredHr.length} items)
                      </span>
                      <div className="flex gap-2">
                        <button
                          disabled={hrPage === 1}
                          onClick={() => { setHrPage(p => Math.max(1, p - 1)); setExpandedHrIndex(null); }}
                          className="px-3 py-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-xs font-bold rounded-lg text-slate-600 disabled:opacity-30 disabled:hover:bg-slate-50 transition-colors"
                        >
                          Previous
                        </button>
                        <button
                          disabled={hrPage === totalHrPages}
                          onClick={() => { setHrPage(p => Math.min(totalHrPages, p + 1)); setExpandedHrIndex(null); }}
                          className="px-3 py-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-xs font-bold rounded-lg text-slate-600 disabled:opacity-30 disabled:hover:bg-slate-50 transition-colors"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        </div>
      )}

      {subTab === 'tech-bank' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm text-left">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4 mb-6">
            <div>
              <h2 className="text-lg font-extrabold text-slate-800">Technical Interview Q&A</h2>
              <p className="text-xs text-slate-500 font-medium mt-1">Review core subjects, programming concepts, web development, and algorithms.</p>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search technical questions..." 
                value={techSearch}
                onChange={e => { setTechSearch(e.target.value); }}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Sidebar selection */}
            <div className="md:col-span-1 border-r border-slate-100 pr-4 space-y-1">
              {Object.keys(TECHNICAL_QUESTIONS).map(cat => (
                <button
                  key={cat}
                  onClick={() => { setSelectedTechCat(cat); setExpandedTechIndex(null); }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${selectedTechCat === cat ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
                >
                  {cat === 'Cplusplus' ? 'C++' : cat === 'RESTAPI' ? 'REST API' : cat}
                </button>
              ))}
            </div>

            {/* Questions list */}
            <div className="md:col-span-3 space-y-3">
              {(() => {
                const rawList = TECHNICAL_QUESTIONS[selectedTechCat] || [];
                const filtered = rawList.filter(item => 
                  item.q.toLowerCase().includes(techSearch.toLowerCase()) ||
                  item.a.toLowerCase().includes(techSearch.toLowerCase()) ||
                  (item.explanation && item.explanation.toLowerCase().includes(techSearch.toLowerCase()))
                );

                if (filtered.length === 0) {
                  return (
                    <div className="text-center py-12 text-slate-400 font-medium text-xs">No technical questions found in this category.</div>
                  );
                }

                return filtered.map((q, idx) => {
                  const keyId = `${selectedTechCat}-${idx}`;
                  const isBookmarked = bookmarkedTechs.includes(keyId);
                  const isCompleted = completedTechs.includes(keyId);
                  const isExpanded = expandedTechIndex === idx;

                  return (
                    <div key={idx} className="border border-slate-100 rounded-2xl hover:border-blue-200 transition-colors bg-white">
                      <div className="px-5 py-4 flex justify-between items-start gap-4">
                        <div className="flex-1 cursor-pointer" onClick={() => setExpandedTechIndex(isExpanded ? null : idx)}>
                          <div className="flex flex-wrap gap-2 items-center">
                            <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase tracking-wider">{q.category}</span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                              q.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700' :
                              q.difficulty === 'Medium' ? 'bg-amber-50 text-amber-700' :
                              'bg-rose-50 text-rose-700'
                            }`}>{q.difficulty}</span>
                          </div>
                          <h3 className="font-extrabold text-slate-800 text-sm mt-2">{q.q}</h3>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          <button 
                            onClick={() => {
                              setBookmarkedTechs(prev => 
                                prev.includes(keyId) ? prev.filter(id => id !== keyId) : [...prev, keyId]
                              );
                            }}
                            className={`p-2 rounded-xl transition-colors ${
                              isBookmarked ? 'bg-blue-50 text-blue-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                            }`}
                            title="Bookmark Question"
                          >
                            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                          </button>
                          <button 
                            onClick={() => {
                              setCompletedTechs(prev => 
                                prev.includes(keyId) ? prev.filter(id => id !== keyId) : [...prev, keyId]
                              );
                            }}
                            className={`p-2 rounded-xl transition-colors ${
                              isCompleted ? 'bg-green-50 text-green-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                            }`}
                            title="Mark Complete"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => setExpandedTechIndex(isExpanded ? null : idx)}
                            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl"
                          >
                            <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="px-5 pb-5 border-t border-slate-50 pt-4 bg-slate-50/50 rounded-b-2xl animate-in slide-in-from-top-2 space-y-4">
                          <div>
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Direct Answer</p>
                            <p className="text-xs font-bold text-slate-800 leading-relaxed bg-white p-3.5 rounded-xl border border-slate-100">{q.a}</p>
                          </div>
                          
                          {q.explanation && (
                            <div>
                              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Deep Explanation</p>
                              <p className="text-xs font-medium text-slate-600 leading-relaxed bg-white p-3.5 rounded-xl border border-slate-100">{q.explanation}</p>
                            </div>
                          )}

                          {q.companyTags && q.companyTags.length > 0 && (
                            <div>
                              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">Frequently Asked At</p>
                              <div className="flex flex-wrap gap-1.5">
                                {q.companyTags.map(tag => (
                                  <span key={tag} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[9px] font-extrabold rounded-md border border-slate-200">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
