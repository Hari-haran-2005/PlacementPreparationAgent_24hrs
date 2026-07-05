import React, { useState, useEffect, useRef } from 'react';
import {
  Search, Filter, ChevronDown, ChevronRight, ChevronLeft,
  Calculator, BrainCircuit, Languages, Timer, Check, X, ArrowLeft,
  Trophy, Bookmark, Flame, Target, Play, FileText, Users,
  CheckCircle2, AlarmClock, Sparkles, SlidersHorizontal, BookOpen,
  Zap, Info, Brain
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AptitudeService } from '../services/api';
import Modal from '../components/Modal';

// ─── DATA ─────────────────────────────────────────────────────────────
const SIDEBAR_CATEGORIES = [
  {
    id: 'quant', label: 'Quantitative Aptitude', icon: Calculator, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100',
    topics: [
      { id: 'number-system', label: 'Number System', questions: 120, completion: 68, difficulty: 'Medium', time: '25 min' },
      { id: 'simplification', label: 'Simplification', questions: 95, completion: 45, difficulty: 'Easy', time: '20 min' },
      { id: 'percentage', label: 'Percentage', questions: 110, completion: 82, difficulty: 'Easy', time: '22 min' },
      { id: 'profit-loss', label: 'Profit & Loss', questions: 100, completion: 30, difficulty: 'Medium', time: '25 min' },
      { id: 'ratio', label: 'Ratio & Proportion', questions: 85, completion: 55, difficulty: 'Easy', time: '18 min' },
      { id: 'average', label: 'Average', questions: 70, completion: 90, difficulty: 'Easy', time: '15 min' },
      { id: 'time-work', label: 'Time & Work', questions: 90, completion: 20, difficulty: 'Medium', time: '22 min' },
      { id: 'tsd', label: 'Time Speed Distance', questions: 105, completion: 10, difficulty: 'Hard', time: '30 min' },
      { id: 'di', label: 'Data Interpretation', questions: 110, completion: 5, difficulty: 'Hard', time: '35 min' },
    ]
  },
  {
    id: 'logical', label: 'Logical Reasoning', icon: BrainCircuit, color: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-100',
    topics: [
      { id: 'blood-relation', label: 'Blood Relation', questions: 65, completion: 80, difficulty: 'Medium', time: '20 min' },
      { id: 'coding-decoding', label: 'Coding Decoding', questions: 80, completion: 55, difficulty: 'Medium', time: '22 min' },
      { id: 'direction', label: 'Direction Sense', questions: 50, completion: 90, difficulty: 'Easy', time: '15 min' },
      { id: 'seating', label: 'Seating Arrangement', questions: 70, completion: 35, difficulty: 'Hard', time: '30 min' },
      { id: 'syllogism', label: 'Syllogism', questions: 60, completion: 65, difficulty: 'Medium', time: '18 min' },
    ]
  },
  {
    id: 'verbal', label: 'Verbal Ability', icon: Languages, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100',
    topics: [
      { id: 'synonyms', label: 'Synonyms', questions: 90, completion: 75, difficulty: 'Easy', time: '20 min' },
      { id: 'antonyms', label: 'Antonyms', questions: 85, completion: 60, difficulty: 'Easy', time: '18 min' },
      { id: 'error-spotting', label: 'Error Spotting', questions: 75, completion: 30, difficulty: 'Medium', time: '22 min' },
      { id: 'rc', label: 'Reading Comprehension', questions: 60, completion: 20, difficulty: 'Hard', time: '40 min' },
    ]
  }
];

const INLINE_QUESTIONS = {
  quant: [
    { id: 1, question: 'A train running at 60 km/hr crosses a pole in 9 seconds. What is the length of the train?', options: ['120 metres', '150 metres', '180 metres', '324 metres'], correctIndex: 1, difficulty: 'Easy', companies: ['TCS', 'Infosys'], explanation: 'Speed = 60 × 5/18 = 50/3 m/s. Length = Speed × Time = (50/3) × 9 = 150 metres.', shortcut: 'Convert km/hr → m/s: multiply by 5/18. Then Length = Speed × Time.' },
    { id: 2, question: 'The compound interest on ₹30,000 at 7% per annum for a period of 2 years compounded annually is?', options: ['₹4,347', '₹4,347.90', '₹4,347.00', '₹4,000'], correctIndex: 1, difficulty: 'Medium', companies: ['Wipro', 'Cognizant'], explanation: 'CI = P(1 + r/100)^n − P = 30000(1.07)^2 − 30000 = 34347 − 30000 = ₹4347.', shortcut: 'For 2 years: CI = P × [(1 + r/100)^2 − 1]' },
  ],
  logical: [
    { id: 1, question: 'A is the son of B. C is the sister of A. D is the father of B. How is A related to D?', options: ['Son', 'Grandson', 'Nephew', 'Brother'], correctIndex: 1, difficulty: 'Easy', companies: ['TCS', 'Wipro'], explanation: 'D is father of B. B is father/mother of A. So A is D\'s grandchild → Grandson.', shortcut: 'Draw a family tree to trace relationships quickly.' },
  ],
  verbal: [
    { id: 1, question: 'Choose the synonym for: AMBIGUOUS', options: ['Clear', 'Vague', 'Determined', 'Precise'], correctIndex: 1, difficulty: 'Easy', companies: ['TCS', 'Accenture'], explanation: '"Ambiguous" means open to more than one interpretation; unclear. "Vague" is the closest synonym.', shortcut: 'AMBIGUOUS = having more than one meaning = unclear = vague' },
  ]
};

// Utils
const DiffBadge = ({ diff }) => {
  const map = { Easy: 'bg-green-100 text-green-700', Medium: 'bg-amber-100 text-amber-700', Hard: 'bg-red-100 text-red-700' };
  return <span className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold uppercase ${map[diff] || 'bg-slate-100 text-slate-600'}`}>{diff}</span>;
};

const Ring = ({ pct, size = 48, stroke = 4, color = '#2563EB' }) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F0" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.5s ease' }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-extrabold text-slate-700">{pct}%</span>
      </div>
    </div>
  );
};

const Bar = ({ pct, color = 'bg-blue-600' }) => (
  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
    <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
  </div>
);

export default function AptitudePractice() {
  const { addActivity, updateAptitudeScore } = useAuth();
  
  const [view, setView] = useState('dashboard');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [expandedCats, setExpandedCats] = useState({ quant: true, logical: true, verbal: false });
  
  // Practice state
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const timerRef = useRef(null);
  const [results, setResults] = useState(null);
  const [isFormulaOpen, setIsFormulaOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerRef.current = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else {
      clearInterval(timerRef.current);
      if (timerActive && timeLeft === 0 && view === 'practice') handleSubmit();
    }
    return () => clearInterval(timerRef.current);
  }, [timerActive, timeLeft]);

  const formatTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  const startPractice = async (topic) => {
    const catId = topic.catId || 'quant';
    try {
      const qs = await AptitudeService.getQuestions(catId);
      setSelectedTopic(topic);
      setQuestions(qs.length > 0 ? qs : (INLINE_QUESTIONS[catId] || INLINE_QUESTIONS.quant));
      setCurrentIdx(0);
      setUserAnswers({});
      setTimeLeft((qs.length > 0 ? qs.length : 2) * 90);
      setTimerActive(true);
      setResults(null);
      setShowHint(false);
      setView('practice');
    } catch (err) {
      console.error("Failed to load questions, using fallback", err);
      const qs = INLINE_QUESTIONS[catId] || INLINE_QUESTIONS.quant;
      setSelectedTopic(topic);
      setQuestions(qs);
      setCurrentIdx(0);
      setUserAnswers({});
      setTimeLeft(qs.length * 90);
      setTimerActive(true);
      setResults(null);
      setShowHint(false);
      setView('practice');
    }
  };

  const handleSubmit = async () => {
    setTimerActive(false);
    clearInterval(timerRef.current);
    const catId = selectedTopic?.catId || 'quant';
    try {
      const res = await AptitudeService.submitQuiz(catId, userAnswers);
      setResults({ correct: res.correct, total: res.total, percentage: res.percentage });
      updateAptitudeScore(res.percentage);
      addActivity({ type: 'aptitude', title: `Aptitude: ${selectedTopic?.label}`, status: `Score: ${res.correct}/${res.total}` });
    } catch (err) {
      console.error("Failed to submit score, using fallback calculation", err);
      const correct = questions.filter((q, i) => userAnswers[i] === q.correctIndex || userAnswers[i] === q.correct_index).length;
      const pct = Math.round((correct / questions.length) * 100);
      setResults({ correct, total: questions.length, percentage: pct });
      updateAptitudeScore(pct);
      addActivity({ type: 'aptitude', title: `Aptitude: ${selectedTopic?.label}`, status: `Score: ${correct}/${questions.length}` });
    }
    setView('results');
  };

  const toggleCat = (id) => setExpandedCats(prev => ({ ...prev, [id]: !prev[id] }));

  // Main UI
  if (view === 'practice' || view === 'results') {
    const currentQ = questions[currentIdx];
    return (
      <div className="flex h-[calc(100vh-8rem)] bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="flex-1 flex flex-col">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-3">
              <button onClick={() => { setView('dashboard'); setTimerActive(false); }} className="p-2 hover:bg-slate-200 rounded-xl transition-colors">
                <ArrowLeft className="w-5 h-5 text-slate-500" />
              </button>
              <h2 className="font-extrabold text-slate-800">{selectedTopic?.label}</h2>
              <DiffBadge diff={selectedTopic?.difficulty} />
            </div>
            {view === 'practice' && (
              <div className="flex items-center gap-4">
                <div className="text-xs font-bold text-slate-500">{Object.keys(userAnswers).length}/{questions.length} answered</div>
                <div className={`px-4 py-2 rounded-xl text-sm font-extrabold flex items-center gap-2 ${timeLeft < 30 ? 'bg-red-50 text-red-600 animate-pulse' : 'bg-white border border-slate-200 text-slate-700'}`}>
                  <AlarmClock className="w-4 h-4" /> {formatTime(timeLeft)}
                </div>
                <button onClick={handleSubmit} className="px-6 py-2 bg-blue-600 text-white font-extrabold rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20">
                  Submit
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-8">
            {view === 'practice' && (
              <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="flex gap-4 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-extrabold flex-shrink-0">
                    {currentIdx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 leading-relaxed pt-1">{currentQ.question}</h3>
                </div>
                <div className="space-y-3 ml-14">
                  {currentQ.options.map((opt, i) => (
                    <button 
                      key={i} 
                      onClick={() => setUserAnswers(prev => ({ ...prev, [currentIdx]: i }))}
                      className={`w-full text-left px-6 py-4 rounded-xl border-2 transition-all font-semibold ${userAnswers[currentIdx] === i ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm' : 'border-slate-100 hover:border-blue-200 hover:bg-slate-50 text-slate-600'}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-6 ml-14">
                  <button 
                    onClick={() => setShowHint(!showHint)} 
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100/50"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> {showHint ? 'Hide Hint' : 'Show Hint'}
                  </button>
                </div>
                {showHint && currentQ.hint && (
                  <div className="mt-3 ml-14 p-3 bg-amber-50 border border-amber-100 rounded-xl text-xs font-semibold text-amber-800 leading-relaxed animate-in slide-in-from-top-2">
                    💡 <strong>Hint:</strong> {currentQ.hint}
                  </div>
                )}
                <div className="flex justify-between mt-8 ml-14">
                  <button onClick={() => { setCurrentIdx(prev => Math.max(0, prev - 1)); setShowHint(false); }} disabled={currentIdx === 0} className="px-6 py-3 font-extrabold text-slate-500 hover:text-slate-800 disabled:opacity-30 transition-colors">Previous</button>
                  <button onClick={() => { setCurrentIdx(prev => Math.min(questions.length - 1, prev + 1)); setShowHint(false); }} disabled={currentIdx === questions.length - 1} className="px-6 py-3 font-extrabold text-slate-500 hover:text-slate-800 disabled:opacity-30 transition-colors">Next</button>
                </div>
              </div>
            )}

            {view === 'results' && (
              <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in duration-500 pb-10">
                <div className="text-center mt-6">
                  <div className="w-32 h-32 mx-auto mb-6 relative">
                    <svg className="w-full h-full -rotate-90">
                      <circle cx="64" cy="64" r="56" stroke="#f1f5f9" strokeWidth="12" fill="none" />
                      <circle cx="64" cy="64" r="56" stroke={results.percentage >= 70 ? '#22c55e' : results.percentage >= 40 ? '#f59e0b' : '#ef4444'} strokeWidth="12" fill="none" strokeDasharray="351" strokeDashoffset={351 - (results.percentage / 100) * 351} className="transition-all duration-1000" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-extrabold text-slate-800">{results.percentage}%</span>
                    </div>
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Test Completed!</h2>
                  <p className="text-slate-500 font-medium mb-6">You got {results.correct} out of {results.total} questions correct.</p>
                  <div className="flex justify-center gap-4 mb-10">
                    <button onClick={() => { setView('dashboard'); }} className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl transition-colors text-xs">
                      Back to Dashboard
                    </button>
                    <button onClick={() => startPractice(selectedTopic)} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl shadow-md transition-colors text-xs">
                      Retry Topic
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-extrabold text-slate-800 text-sm pl-1 border-l-4 border-blue-600 text-left">Detailed Answer Review</h3>
                  {questions.map((q, idx) => {
                    const isCorrect = userAnswers[idx] === q.correct_index || userAnswers[idx] === q.correctIndex;
                    return (
                      <div key={idx} className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-4">
                        <div className="flex gap-3">
                          <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs text-white ${isCorrect ? 'bg-green-500' : 'bg-red-500'}`}>
                            {idx + 1}
                          </div>
                          <p className="font-bold text-slate-800 text-sm leading-relaxed">{q.question}</p>
                        </div>
                        <div className="ml-9 space-y-2">
                          <p className="text-xs font-semibold text-slate-600">Your Answer: <span className={isCorrect ? 'text-green-600 font-bold' : 'text-red-500 font-bold'}>{q.options[userAnswers[idx]] || 'Unanswered'}</span></p>
                          {!isCorrect && (
                            <p className="text-xs font-semibold text-slate-600">Correct Answer: <span className="text-green-600 font-bold">{q.options[q.correct_index || q.correctIndex]}</span></p>
                          )}
                          <div className="mt-4 pt-3 border-t border-slate-200/80 space-y-2">
                            <p className="text-xs font-bold text-slate-700">💡 Explanation:</p>
                            <p className="text-xs text-slate-500 font-medium bg-white p-3 rounded-xl border border-slate-100">{q.explanation}</p>
                            {q.shortcut && (
                              <>
                                <p className="text-xs font-bold text-indigo-700 mt-2">⚡ Quick Shortcut:</p>
                                <p className="text-xs text-indigo-600 font-medium bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/50">{q.shortcut}</p>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    );
  }

  // Dashboard View
  return (
    <div className="flex flex-col lg:flex-row gap-6 font-sans">
      
      {/* ─── LEFT: MAIN CONTENT ─── */}
      <div className="flex-1 space-y-6 min-w-0">
        
        {/* HERO DASHBOARD */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-lg">
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight mb-1">Aptitude Arena</h1>
                <p className="text-blue-200 font-medium text-sm max-w-lg">Master quantitative, logical, and verbal reasoning skills. Required for 95% of top tech companies' initial screening.</p>
              </div>
              <button 
                onClick={() => setIsFormulaOpen(true)}
                className="px-4 py-2 bg-white/20 border border-white/20 rounded-xl text-xs font-bold hover:bg-white/30 flex items-center gap-1.5 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-white" /> View Formula Sheet
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-blue-200 uppercase tracking-wider mb-1">Today's Challenge</p>
                  <p className="text-lg font-extrabold">Time & Work</p>
                </div>
                <button onClick={() => startPractice({ id: 'time-work', label: 'Time & Work', catId: 'quant', difficulty: 'Medium' })} className="w-12 h-12 bg-white text-blue-600 rounded-xl flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-black/10">
                  <Play className="w-5 h-5 fill-current" />
                </button>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 flex items-center gap-4">
                <div className="flex-shrink-0">
                  <Ring pct={42} size={56} stroke={6} color="#60A5FA" />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-200 uppercase tracking-wider mb-1">Overall Progress</p>
                  <p className="text-lg font-extrabold">42% Complete</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TOPIC CATEGORIES */}
        <div className="space-y-4">
          {SIDEBAR_CATEGORIES.map(cat => (
            <div key={cat.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <button onClick={() => toggleCat(cat.id)} className="w-full px-6 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${cat.bg} text-blue-600`} style={{ color: cat.color.replace('text-', '') }}>
                    <cat.icon className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h2 className="text-lg font-extrabold text-slate-800">{cat.label}</h2>
                    <p className="text-xs font-semibold text-slate-500 mt-1">{cat.topics.length} Topics · ~45 hrs</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex flex-col items-end">
                    <span className="text-xs font-bold text-slate-700 mb-1">
                      {Math.round(cat.topics.reduce((a,t)=>a+t.completion,0)/cat.topics.length)}% Mastered
                    </span>
                    <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${cat.color.replace('text-', 'bg-')}`} style={{ width: `${Math.round(cat.topics.reduce((a,t)=>a+t.completion,0)/cat.topics.length)}%` }} />
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${expandedCats[cat.id] ? 'rotate-180' : ''}`} />
                </div>
              </button>
              
              {/* Expandable Topics Grid */}
              <div className={`transition-all duration-300 overflow-hidden ${expandedCats[cat.id] ? 'max-h-[2000px] opacity-100 border-t border-slate-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 bg-slate-50/50">
                  {cat.topics.map(topic => (
                    <div key={topic.id} className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md hover:border-blue-200 transition-all group">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <Ring pct={topic.completion} size={40} color={topic.completion === 100 ? '#22c55e' : '#2563EB'} />
                          <div>
                            <h4 className="font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors">{topic.label}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <DiffBadge diff={topic.difficulty} />
                              <span className="text-[10px] font-bold text-slate-400">{topic.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                          {topic.questions} Questions
                        </div>
                        <div className="flex gap-2">
                          <button className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 hover:text-amber-500 hover:bg-amber-50 transition-colors" title="Bookmark">
                            <Bookmark className="w-4 h-4" />
                          </button>
                          <button className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-100 hover:scale-105 transition-all" title="AI Explain">
                            <Sparkles className="w-4 h-4" />
                          </button>
                          <button onClick={() => startPractice({ ...topic, catId: cat.id })} className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold rounded-lg transition-colors">
                            Practice
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── RIGHT PANEL: COMPACT CARDS ─── */}
      <div className="w-full lg:w-72 flex-shrink-0 space-y-4">
        
        {/* Today's Goal */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2"><Target className="w-4 h-4 text-blue-500" /> Today's Goal</h3>
            <span className="text-xs font-bold text-slate-400">4/10</span>
          </div>
          <Bar pct={40} />
          <p className="text-[10px] font-semibold text-slate-500 mt-3">Solve 6 more questions to maintain your 7-day streak.</p>
        </div>

        {/* AI Recommendation */}
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-indigo-100 p-5 shadow-sm">
          <h3 className="text-sm font-extrabold text-indigo-900 mb-2 flex items-center gap-2"><Sparkles className="w-4 h-4 text-indigo-500" /> AI Coach Suggests</h3>
          <p className="text-xs font-medium text-indigo-700 leading-relaxed mb-4">Your accuracy in "Time & Work" is low (32%). I recommend practicing 10 easy questions before moving to medium.</p>
          <button onClick={() => startPractice({ id: 'time-work', label: 'Time & Work', catId: 'quant', difficulty: 'Easy' })} className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold rounded-xl transition-colors shadow-sm">
            Start Practice
          </button>
        </div>

        {/* Weak Areas */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-extrabold text-slate-800 mb-3 flex items-center gap-2"><Brain className="w-4 h-4 text-red-500" /> Focus Areas</h3>
          <div className="space-y-3">
            {[
              { name: 'Data Interpretation', accuracy: 25 },
              { name: 'Permutation & Comb.', accuracy: 30 },
              { name: 'Reading Comprehension', accuracy: 45 }
            ].map(area => (
              <div key={area.name}>
                <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
                  <span>{area.name}</span>
                  <span className="text-red-500">{area.accuracy}% Acc</span>
                </div>
                <div className="h-1 w-full bg-slate-100 rounded-full">
                  <div className="h-full bg-red-400 rounded-full" style={{ width: `${area.accuracy}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strong Areas */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-extrabold text-slate-800 mb-3 flex items-center gap-2"><Trophy className="w-4 h-4 text-emerald-500" /> Strong Areas</h3>
          <div className="flex flex-wrap gap-2">
            {['Average', 'Number System', 'Blood Relation', 'Synonyms'].map(area => (
              <span key={area} className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg text-[10px] font-extrabold">
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Revision Reminder */}
        <div className="bg-amber-50 rounded-2xl border border-amber-100 p-5 shadow-sm">
          <h3 className="text-sm font-extrabold text-amber-900 mb-2 flex items-center gap-2"><AlarmClock className="w-4 h-4 text-amber-500" /> Revision Due</h3>
          <p className="text-xs font-medium text-amber-700 leading-relaxed mb-3">You haven't practiced <strong>Direction Sense</strong> in 14 days.</p>
          <button className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold rounded-xl transition-colors shadow-sm">
            Quick Revise
          </button>
        </div>

      </div>
    </div>
  );
}
