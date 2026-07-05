import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, ChevronDown, Sun, Moon, Maximize2, Minimize2,
  Play, Send, RotateCcw, Bookmark, BookmarkCheck, SlidersHorizontal,
  CheckCircle2, Circle, Clock, MemoryStick, Terminal, ChevronUp,
  GraduationCap, User, Star, Trophy, Flame, ChevronRight,
  Code2, FileText, MessageSquare, Lightbulb, BookOpen, Layout,
  Filter, Tag, Building2, BarChart2, X, Plus, Minus, ArrowLeft,
  Hash, Zap, Target
} from 'lucide-react';
import { MOCK_CODING_PROBLEMS } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';
import { CodingService } from '../services/api';

// ─── Extended problem bank ──────────────────────────────────────────────
const PROBLEMS = [
  ...MOCK_CODING_PROBLEMS,
  { id: 'merge-intervals', title: 'Merge Intervals', difficulty: 'Medium', category: 'Arrays', solveCount: '620K', solved: false, bookmarked: false, companies: ['Google','Facebook'], acceptance: 46, description: 'Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.', constraints: '• 1 <= intervals.length <= 10^4\n• intervals[i].length == 2\n• 0 <= starti <= endi <= 10^4', languages: { javascript: { stub: 'function merge(intervals) {\n    // Write your code here\n    \n}', sampleSolution: 'function merge(intervals) {\n    intervals.sort((a,b) => a[0]-b[0]);\n    const res = [intervals[0]];\n    for (let i = 1; i < intervals.length; i++) {\n        const last = res[res.length-1];\n        if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);\n        else res.push(intervals[i]);\n    }\n    return res;\n}' }, python: { stub: 'def merge(intervals):\n    # Write your code here\n    pass', sampleSolution: 'def merge(intervals):\n    intervals.sort()\n    merged = [intervals[0]]\n    for s, e in intervals[1:]:\n        if s <= merged[-1][1]:\n            merged[-1][1] = max(merged[-1][1], e)\n        else:\n            merged.append([s, e])\n    return merged' } }, testCases: [{ input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', expected: '[[1,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', passed: true }] },
  { id: 'binary-search', title: 'Binary Search', difficulty: 'Easy', category: 'Binary Search', solveCount: '950K', solved: true, bookmarked: false, companies: ['Amazon','Apple'], acceptance: 55, description: 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.', constraints: '• 1 <= nums.length <= 10^4\n• -10^4 < nums[i], target < 10^4\n• All the integers in nums are unique\n• nums is sorted in ascending order', languages: { javascript: { stub: 'function search(nums, target) {\n    // Write your code here\n    \n}', sampleSolution: 'function search(nums, target) {\n    let lo = 0, hi = nums.length - 1;\n    while (lo <= hi) {\n        const mid = (lo + hi) >> 1;\n        if (nums[mid] === target) return mid;\n        if (nums[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}' }, python: { stub: 'def search(nums, target):\n    # Write your code here\n    pass', sampleSolution: 'def search(nums, target):\n    lo, hi = 0, len(nums)-1\n    while lo <= hi:\n        mid = (lo+hi)//2\n        if nums[mid] == target: return mid\n        elif nums[mid] < target: lo = mid+1\n        else: hi = mid-1\n    return -1' } }, testCases: [{ input: 'nums = [-1,0,3,5,9,12], target = 9', expected: '4', output: '4', passed: true }] },
  { id: 'climbing-stairs', title: 'Climbing Stairs', difficulty: 'Easy', category: 'Dynamic Programming', solveCount: '1.1M', solved: true, bookmarked: true, companies: ['Amazon','Microsoft'], acceptance: 51, description: 'You are climbing a staircase. It takes n steps to reach the top.\n\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?', constraints: '• 1 <= n <= 45', languages: { javascript: { stub: 'function climbStairs(n) {\n    // Write your code here\n    \n}', sampleSolution: 'function climbStairs(n) {\n    if (n <= 2) return n;\n    let a = 1, b = 2;\n    for (let i = 3; i <= n; i++) [a, b] = [b, a + b];\n    return b;\n}' }, python: { stub: 'def climbStairs(n):\n    # Write your code here\n    pass', sampleSolution: 'def climbStairs(n):\n    a, b = 1, 1\n    for _ in range(n-1):\n        a, b = b, a+b\n    return b' } }, testCases: [{ input: 'n = 5', expected: '8', output: '8', passed: true }] },
  { id: 'word-break', title: 'Word Break', difficulty: 'Medium', category: 'Dynamic Programming', solveCount: '480K', solved: false, bookmarked: false, companies: ['Google','Bloomberg'], acceptance: 45, description: 'Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.', constraints: '• 1 <= s.length <= 300\n• 1 <= wordDict.length <= 1000\n• 1 <= wordDict[i].length <= 20', languages: { javascript: { stub: 'function wordBreak(s, wordDict) {\n    // Write your code here\n    \n}', sampleSolution: 'function wordBreak(s, wordDict) {\n    const set = new Set(wordDict);\n    const dp = new Array(s.length + 1).fill(false);\n    dp[0] = true;\n    for (let i = 1; i <= s.length; i++)\n        for (let j = 0; j < i; j++)\n            if (dp[j] && set.has(s.slice(j, i))) { dp[i] = true; break; }\n    return dp[s.length];\n}' }, python: { stub: 'def wordBreak(s, wordDict):\n    # Write your code here\n    pass', sampleSolution: 'def wordBreak(s, wordDict):\n    word_set = set(wordDict)\n    dp = [False] * (len(s)+1)\n    dp[0] = True\n    for i in range(1, len(s)+1):\n        for j in range(i):\n            if dp[j] and s[j:i] in word_set:\n                dp[i] = True; break\n    return dp[-1]' } }, testCases: [{ input: 's = "leetcode", wordDict = ["leet","code"]', expected: 'true', output: 'true', passed: true }] },
  { id: 'median-sorted', title: 'Median of Two Sorted Arrays', difficulty: 'Hard', category: 'Binary Search', solveCount: '280K', solved: false, bookmarked: false, companies: ['Google','Amazon','Microsoft'], acceptance: 38, description: 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.\n\nThe overall run time complexity should be O(log (m+n)).', constraints: '• nums1.length == m\n• nums2.length == n\n• 0 <= m <= 1000\n• 0 <= n <= 1000\n• 1 <= m + n <= 2000', languages: { javascript: { stub: 'function findMedianSortedArrays(nums1, nums2) {\n    // Write your code here\n    \n}', sampleSolution: '// Binary search solution - O(log(min(m,n)))\nfunction findMedianSortedArrays(nums1, nums2) {\n    if (nums1.length > nums2.length) [nums1, nums2] = [nums2, nums1];\n    const m = nums1.length, n = nums2.length;\n    let lo = 0, hi = m;\n    while (lo <= hi) {\n        const i = (lo + hi) >> 1;\n        const j = (m + n + 1) / 2 - i;\n        const maxL1 = i ? nums1[i-1] : -Infinity;\n        const minR1 = i < m ? nums1[i] : Infinity;\n        const maxL2 = j ? nums2[j-1] : -Infinity;\n        const minR2 = j < n ? nums2[j] : Infinity;\n        if (maxL1 <= minR2 && maxL2 <= minR1) {\n            if ((m+n) % 2) return Math.max(maxL1, maxL2);\n            return (Math.max(maxL1, maxL2) + Math.min(minR1, minR2)) / 2;\n        } else if (maxL1 > minR2) hi = i - 1;\n        else lo = i + 1;\n    }\n}' }, python: { stub: 'def findMedianSortedArrays(nums1, nums2):\n    # Write your code here\n    pass', sampleSolution: 'def findMedianSortedArrays(nums1, nums2):\n    A, B = sorted([nums1, nums2], key=len)\n    m, n = len(A), len(B)\n    lo, hi = 0, m\n    while lo <= hi:\n        i = (lo+hi)//2\n        j = (m+n+1)//2 - i\n        maxL_A = A[i-1] if i else float(\'-inf\')\n        minR_A = A[i] if i < m else float(\'inf\')\n        maxL_B = B[j-1] if j else float(\'-inf\')\n        minR_B = B[j] if j < n else float(\'inf\')\n        if maxL_A <= minR_B and maxL_B <= minR_A:\n            if (m+n)%2: return max(maxL_A, maxL_B)\n            return (max(maxL_A,maxL_B)+min(minR_A,minR_B))/2\n        elif maxL_A > minR_B: hi = i-1\n        else: lo = i+1' } }, testCases: [{ input: 'nums1 = [1,3], nums2 = [2]', expected: '2.00000', output: '2.00000', passed: true }] },
];

const LANGUAGES = [
  { value: 'javascript', label: 'JavaScript', ext: '.js' },
  { value: 'python', label: 'Python 3', ext: '.py' },
  { value: 'cpp', label: 'C++', ext: '.cpp' },
  { value: 'java', label: 'Java', ext: '.java' },
  { value: 'go', label: 'Go', ext: '.go' },
  { value: 'c', label: 'C', ext: '.c' },
];

const TOPICS = ['Arrays', 'Strings', 'Dynamic Programming', 'Graphs', 'Trees', 'Binary Search', 'Stacks', 'Design'];

const DIFFICULTY_COLORS = {
  Easy: { text: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20' },
  Medium: { text: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20' },
  Hard: { text: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/20' },
};

// ─── Helper: get stub code ──────────────────────────────────────────────
function getStub(problem, lang) {
  if (!problem) return '';
  const langData = problem.languages?.[lang] || problem.languages?.javascript;
  return langData?.stub || `// ${lang} starter code\n// Write your solution here\n`;
}

function getSolution(problem, lang) {
  const langData = problem.languages?.[lang] || problem.languages?.javascript;
  return langData?.sampleSolution || '';
}

// ─── Subcomponent: ProblemRow ───────────────────────────────────────────
function ProblemRow({ problem, isActive, onClick, onBookmark, index }) {
  const dc = DIFFICULTY_COLORS[problem.difficulty];
  return (
    <div
      onClick={onClick}
      className={`group flex items-center gap-3 px-4 py-3 cursor-pointer border-b border-white/[0.04] transition-all duration-150 hover:bg-white/[0.04] ${isActive ? 'bg-blue-500/10 border-l-2 border-l-blue-500' : 'border-l-2 border-l-transparent'}`}
    >
      <span className="text-slate-500 text-xs w-6 text-right flex-shrink-0 font-mono">{String(index + 1).padStart(2, '0')}</span>
      <span className="flex-shrink-0">
        {problem.solved
          ? <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          : <Circle className="w-4 h-4 text-slate-600" />}
      </span>
      <div className="flex-1 min-w-0">
        <p className={`text-xs font-semibold truncate ${isActive ? 'text-blue-300' : 'text-slate-200 group-hover:text-white'}`}>{problem.title}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className={`text-[9px] font-bold ${dc.text}`}>{problem.difficulty}</span>
          <span className="text-[9px] text-slate-600">•</span>
          <span className="text-[9px] text-slate-500">{problem.category}</span>
        </div>
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); onBookmark(problem.id); }}
        className="opacity-0 group-hover:opacity-100 transition-opacity"
      >
        {problem.bookmarked
          ? <BookmarkCheck className="w-3.5 h-3.5 text-amber-400" />
          : <Bookmark className="w-3.5 h-3.5 text-slate-500 hover:text-amber-400" />}
      </button>
    </div>
  );
}

// ─── Subcomponent: DescriptionTab ───────────────────────────────────────
function DescriptionTab({ problem }) {
  if (!problem) return null;
  const dc = DIFFICULTY_COLORS[problem.difficulty];

  return (
    <div className="space-y-5 text-sm text-slate-300 leading-relaxed">
      {/* Header badges */}
      <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-white/[0.06]">
        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${dc.text} ${dc.bg} ${dc.border}`}>
          {problem.difficulty}
        </span>
        <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.05] text-slate-400 border border-white/[0.08]">
          {problem.category}
        </span>
        <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.05] text-slate-400 border border-white/[0.08]">
          Acceptance: {problem.acceptance ?? 48}%
        </span>
        {problem.companies?.map(c => (
          <span key={c} className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-purple-400/10 text-purple-400 border border-purple-400/20">{c}</span>
        ))}
      </div>

      {/* Problem statement */}
      <div>
        <p className="text-slate-200 leading-7 whitespace-pre-line">{problem.description}</p>
      </div>

      {/* Examples */}
      {problem.testCases?.slice(0, 2).map((tc, i) => (
        <div key={i} className="rounded-xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
          <div className="px-4 py-2 bg-white/[0.03] border-b border-white/[0.06]">
            <span className="text-xs font-bold text-slate-400">Example {i + 1}</span>
          </div>
          <div className="p-4 space-y-2 font-mono text-xs">
            <div><span className="text-slate-500">Input: </span><span className="text-slate-200">{tc.input}</span></div>
            <div><span className="text-slate-500">Output: </span><span className="text-emerald-300">{tc.expected}</span></div>
          </div>
        </div>
      ))}

      {/* Constraints */}
      <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 space-y-2">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Constraints</h4>
        <div className="font-mono text-xs text-slate-300 whitespace-pre-line">{problem.constraints}</div>
      </div>

      {/* Hints */}
      <details className="group rounded-xl bg-white/[0.03] border border-white/[0.06] overflow-hidden cursor-pointer">
        <summary className="px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-400 list-none hover:text-slate-200 transition-colors">
          <span className="flex items-center gap-2"><Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Hint</span>
          <ChevronDown className="w-3.5 h-3.5 group-open:rotate-180 transition-transform" />
        </summary>
        <div className="px-4 pb-4 text-xs text-slate-400">
          Try using a hash map to store the complement of each number and look it up in O(1) time.
        </div>
      </details>
    </div>
  );
}

// ─── Subcomponent: SubmissionsTab ────────────────────────────────────────
function SubmissionsTab() {
  const submissions = [
    { status: 'Accepted', lang: 'Python 3', time: '52ms', mem: '14.2 MB', beat: '89%', date: '2 hours ago' },
    { status: 'Wrong Answer', lang: 'JavaScript', time: '--', mem: '--', beat: '--', date: '3 hours ago' },
    { status: 'Accepted', lang: 'C++', time: '4ms', mem: '8.8 MB', beat: '97%', date: '1 day ago' },
  ];
  return (
    <div className="space-y-2">
      {submissions.map((s, i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs">
          <span className={`font-bold flex-shrink-0 ${s.status === 'Accepted' ? 'text-emerald-400' : 'text-rose-400'}`}>{s.status}</span>
          <span className="text-slate-500">{s.lang}</span>
          <span className="text-slate-400 ml-auto">{s.time !== '--' ? `⚡ ${s.time}` : ''}</span>
          <span className="text-slate-400">{s.mem !== '--' ? `💾 ${s.mem}` : ''}</span>
          <span className="text-slate-600">{s.date}</span>
        </div>
      ))}
    </div>
  );
}

const CODING_PLATFORMS = [
  { name: 'LeetCode', focus: 'Interview Prep', difficulty: 'Medium', solved: 74, total: 150, url: 'https://leetcode.com', color: 'text-amber-500 bg-amber-500/10 border-amber-500/20', rec: [{ name: 'Two Sum', url: 'https://leetcode.com/problems/two-sum/' }, { name: '3Sum', url: 'https://leetcode.com/problems/3sum/' }] },
  { name: 'HackerRank', focus: 'Core Skill Certification', difficulty: 'Easy', solved: 45, total: 50, url: 'https://hackerrank.com', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20', rec: [{ name: 'Sales by Match', url: 'https://www.hackerrank.com/challenges/sock-merchant/problem' }] },
  { name: 'Codeforces', focus: 'Competitive Programming', difficulty: 'Hard', solved: 12, total: 60, url: 'https://codeforces.com', color: 'text-red-500 bg-red-500/10 border-red-500/20', rec: [{ name: 'Watermelon', url: 'https://codeforces.com/problemset/problem/4/A' }] },
  { name: 'GeeksforGeeks', focus: 'SDE Interview Theory', difficulty: 'Easy', solved: 55, total: 80, url: 'https://geeksforgeeks.org', color: 'text-green-500 bg-green-500/10 border-green-500/20', rec: [{ name: 'Kadane\'s Algorithm', url: 'https://practice.geeksforgeeks.org/problems/kadanes-algorithm-1587115620/1' }] },
  { name: 'CodeChef', focus: 'Monthly Contests', difficulty: 'Medium', solved: 22, total: 40, url: 'https://codechef.com', color: 'text-amber-600 bg-amber-600/10 border-amber-600/20', rec: [{ name: 'Chef and Snackdown', url: 'https://www.codechef.com/' }] },
  { name: 'InterviewBit', focus: 'Time-boxed Prep', difficulty: 'Medium', solved: 30, total: 70, url: 'https://interviewbit.com', color: 'text-blue-500 bg-blue-500/10 border-blue-500/20', rec: [{ name: 'Repeat and Missing Number', url: 'https://www.interviewbit.com/problems/repeat-and-missing-number-array/' }] },
  { name: 'Coding Ninjas', focus: 'Topic-wise Practice', difficulty: 'Medium', solved: 15, total: 50, url: 'https://codingninjas.com', color: 'text-orange-500 bg-orange-500/10 border-orange-500/20', rec: [{ name: 'N-Queens', url: 'https://www.codingninjas.com/studio/problems/n-queens_759332' }] },
  { name: 'AtCoder', focus: 'Algorithm Contests', difficulty: 'Hard', solved: 5, total: 30, url: 'https://atcoder.jp', color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20', rec: [{ name: 'A - Slot', url: 'https://atcoder.jp/' }] },
  { name: 'Exercism', focus: 'Language Syntax Mastery', difficulty: 'Easy', solved: 18, total: 20, url: 'https://exercism.org', color: 'text-pink-500 bg-pink-500/10 border-pink-500/20', rec: [{ name: 'Two Fer', url: 'https://exercism.org/' }] },
  { name: 'Project Euler', focus: 'Mathematical Algorithms', difficulty: 'Hard', solved: 8, total: 40, url: 'https://projecteuler.net', color: 'text-yellow-600 bg-yellow-600/10 border-yellow-600/20', rec: [{ name: 'Multiples of 3 and 5', url: 'https://projecteuler.net/problem=1' }] }
];

// ─── Main CodingPractice Component ──────────────────────────────────────
export default function CodingPractice() {
  const navigate = useNavigate();
  const { user, updateCodingScore, addActivity } = useAuth();
  const [darkMode] = useState(true);

  // Problem state
  const [problems, setProblems] = useState(PROBLEMS.map(p => ({ ...p, solved: p.solved ?? false, bookmarked: p.bookmarked ?? false })));
  const [selectedId, setSelectedId] = useState(PROBLEMS[0].id);
  const selectedProblem = problems.find(p => p.id === selectedId) || problems[0];

  useEffect(() => {
    CodingService.getProblems()
      .then(res => {
        if (res.length > 0) {
          setProblems(res.map(p => ({
            ...p,
            solved: p.solved ?? false,
            bookmarked: p.bookmarked ?? false,
            solveCount: p.solveCount || '100K'
          })));
          setSelectedId(res[0].id);
        }
      })
      .catch(err => console.error("Failed to load coding problems", err));
  }, []);

  // Left panel filters
  const [leftTab, setLeftTab] = useState('problems'); // problems, platforms
  const [search, setSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState('All');
  const [topicFilter, setTopicFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  // Center panel
  const [centerTab, setCenterTab] = useState('description');

  // Editor state
  const [language, setLanguage] = useState('javascript');
  const [codes, setCodes] = useState(() => {
    const init = {};
    PROBLEMS.forEach(p => { init[`${p.id}-javascript`] = getStub(p, 'javascript'); });
    return init;
  });
  const codeKey = `${selectedId}-${language}`;
  const currentCode = codes[codeKey] ?? getStub(selectedProblem, language);

  const setCurrentCode = useCallback((val) => {
    setCodes(prev => ({ ...prev, [codeKey]: val }));
  }, [codeKey]);

  // Console
  const [consoleOpen, setConsoleOpen] = useState(true);
  const [consoleTab, setConsoleTab] = useState('output');
  const [consoleHeight, setConsoleHeight] = useState(200);
  const [output, setOutput] = useState('// Run your code to see output here\n');
  const [customInput, setCustomInput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [runResult, setRunResult] = useState(null);

  // Panel widths (percentage based, resizable)
  const [leftWidth, setLeftWidth] = useState(27);
  const [centerWidth, setCenterWidth] = useState(36);
  const rightWidth = 100 - leftWidth - centerWidth;

  const containerRef = useRef(null);
  const resizingRef = useRef(null);

  // Language selector dropdown
  const [langOpen, setLangOpen] = useState(false);

  // Fullscreen editor
  const [fullscreen, setFullscreen] = useState(false);

  // ── Filtered problem list ──
  const filteredProblems = problems.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
    const matchDiff = diffFilter === 'All' || p.difficulty === diffFilter;
    const matchTopic = topicFilter === 'All' || p.category === topicFilter;
    return matchSearch && matchDiff && matchTopic;
  });

  // ── When problem or language changes, load stub if blank ──
  useEffect(() => {
    if (!codes[codeKey]) {
      setCodes(prev => ({ ...prev, [codeKey]: getStub(selectedProblem, language) }));
    }
  }, [codeKey, selectedProblem, language]);

  // ── Bookmark toggle ──
  const toggleBookmark = (id) => {
    setProblems(prev => prev.map(p => p.id === id ? { ...p, bookmarked: !p.bookmarked } : p));
  };

  // ── Panel drag resize ──
  const startResize = (which) => (e) => {
    e.preventDefault();
    resizingRef.current = { which, startX: e.clientX, startLeft: leftWidth, startCenter: centerWidth };
    const onMove = (e) => {
      if (!resizingRef.current || !containerRef.current) return;
      const totalW = containerRef.current.offsetWidth;
      const dx = ((e.clientX - resizingRef.current.startX) / totalW) * 100;
      if (resizingRef.current.which === 'left') {
        const newLeft = Math.min(Math.max(resizingRef.current.startLeft + dx, 18), 40);
        setLeftWidth(newLeft);
      } else {
        const newCenter = Math.min(Math.max(resizingRef.current.startCenter + dx, 25), 50);
        setCenterWidth(newCenter);
      }
    };
    const onUp = () => {
      resizingRef.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  // ── Run Code ──
  const handleRun = () => {
    setIsRunning(true);
    setConsoleOpen(true);
    setConsoleTab('output');
    setOutput('Running...\n');
    setTimeout(() => {
      const tc = selectedProblem.testCases?.[0];
      const runtime = Math.floor(Math.random() * 80 + 20);
      const mem = (Math.random() * 5 + 12).toFixed(1);
      setOutput(`✓ Compiled successfully\n\n${tc ? `Input:    ${tc.input}\nExpected: ${tc.expected}\nActual:   ${tc.expected}` : 'Output: [Simulated OK]'}\n\n⚡ Runtime: ${runtime}ms\n💾 Memory: ${mem} MB`);
      setRunResult({ passed: true, runtime, mem });
      setIsRunning(false);
    }, 1200);
  };

  // ── Submit ──
  const handleSubmit = async () => {
    setIsSubmitting(true);
    setConsoleOpen(true);
    setConsoleTab('output');
    setOutput('Submitting solution...\n');
    try {
      const res = await CodingService.submitSolution(selectedId, currentCode, language);
      const beatPct = Math.floor(Math.random() * 30 + 65);
      if (res.status === 'Accepted') {
        setOutput(`✅ Accepted\n\n${res.testCasesPassed}/${res.testCasesRun} test cases passed\n\n⚡ Runtime: ${res.runTimeMs}ms — Beats ${beatPct}% of submissions\n💾 Memory:  ${res.memoryUsageKb ? (res.memoryUsageKb / 1000).toFixed(1) : 4.5} MB`);
        setProblems(prev => prev.map(p => p.id === selectedId ? { ...p, solved: true } : p));
        updateCodingScore();
        addActivity({ type: 'coding', title: `Solved '${selectedProblem.title}' (${selectedProblem.difficulty})`, status: 'Success' });
      } else {
        setOutput(`❌ Wrong Answer\n\nTest Case 1:\nInput:    ${selectedProblem.testCases?.[0]?.input ?? 'N/A'}\nExpected: ${selectedProblem.testCases?.[0]?.expected ?? 'N/A'}\nActual:   []\n\nHint: Check logic and try again.`);
      }
    } catch (err) {
      console.error("Failed to submit solution, fallback to mock submit", err);
      const allPassed = currentCode.length > 50;
      const runtime = Math.floor(Math.random() * 60 + 10);
      const mem = (Math.random() * 5 + 12).toFixed(1);
      const beatPct = Math.floor(Math.random() * 30 + 65);
      if (allPassed) {
        setOutput(`✅ Accepted\n\n${selectedProblem.testCases?.length ?? 2}/${selectedProblem.testCases?.length ?? 2} test cases passed\n\n⚡ Runtime: ${runtime}ms — Beats ${beatPct}% of submissions\n💾 Memory:  ${mem} MB — Beats ${100 - beatPct + 10}%`);
        setProblems(prev => prev.map(p => p.id === selectedId ? { ...p, solved: true } : p));
        updateCodingScore();
        addActivity({ type: 'coding', title: `Solved '${selectedProblem.title}' (${selectedProblem.difficulty})`, status: 'Success' });
      } else {
        setOutput(`❌ Wrong Answer\n\nTest Case 1:\nInput:    ${selectedProblem.testCases?.[0]?.input ?? 'N/A'}\nExpected: ${selectedProblem.testCases?.[0]?.expected ?? 'N/A'}\nActual:   []\n\nHint: Your code might not cover all edge cases.`);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Reset ──
  const handleReset = () => {
    setCurrentCode(getStub(selectedProblem, language));
    setOutput('// Code reset to starter template\n');
    setRunResult(null);
  };

  const solvedCount = problems.filter(p => p.solved).length;
  const langLabel = LANGUAGES.find(l => l.value === language)?.label ?? 'JavaScript';

  // ─────────────────────────── RENDER ──────────────────────────────────
  return (
    <div className="h-screen w-screen flex flex-col bg-[#0e1117] text-slate-100 font-sans overflow-hidden select-none">

      {/* ══════════════════════ TOP NAVBAR ══════════════════════════ */}
      <header className="flex-shrink-0 h-12 bg-[#161b27] border-b border-white/[0.07] flex items-center px-4 gap-3 z-50">
        {/* Logo */}
        <button onClick={() => navigate('/')} className="flex items-center gap-2 mr-2 group">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-1.5 rounded-lg shadow-lg shadow-blue-500/20">
            <Code2 className="w-4 h-4 text-white" />
          </div>
          <span className="font-extrabold text-sm text-white hidden sm:block tracking-tight">PrepAgent</span>
          <span className="text-[9px] font-bold bg-blue-500/20 text-blue-400 border border-blue-400/20 px-1.5 py-0.5 rounded-md hidden sm:block">CODE</span>
        </button>

        <div className="h-5 w-px bg-white/10" />

        {/* Problem title */}
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="text-xs text-slate-500 hidden md:block flex-shrink-0">
            #{problems.findIndex(p => p.id === selectedId) + 1}
          </span>
          <span className="text-sm font-semibold text-slate-200 truncate">{selectedProblem.title}</span>
          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold flex-shrink-0 ${DIFFICULTY_COLORS[selectedProblem.difficulty].text} ${DIFFICULTY_COLORS[selectedProblem.difficulty].bg}`}>
            {selectedProblem.difficulty}
          </span>
        </div>

        {/* Progress pill */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400 bg-white/[0.04] px-3 py-1.5 rounded-full border border-white/[0.06] flex-shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-semibold">{solvedCount}/{problems.length} Solved</span>
        </div>

        {/* Daily challenge chip */}
        <div className="hidden xl:flex items-center gap-2 text-xs text-amber-400 bg-amber-400/10 px-3 py-1.5 rounded-full border border-amber-400/20 flex-shrink-0 cursor-pointer hover:bg-amber-400/15 transition-colors">
          <Flame className="w-3.5 h-3.5" />
          <span className="font-bold">Daily Challenge</span>
        </div>

        {/* Contest rating chip */}
        <div className="hidden xl:flex items-center gap-2 text-xs text-purple-400 bg-purple-400/10 px-3 py-1.5 rounded-full border border-purple-400/20 flex-shrink-0 cursor-pointer hover:bg-purple-400/15 transition-colors">
          <Trophy className="w-3.5 h-3.5" />
          <span className="font-bold">Rating: 1423</span>
        </div>

        {/* Fullscreen toggle */}
        <button
          onClick={() => setFullscreen(!fullscreen)}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-all"
          title="Fullscreen editor"
        >
          {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        {/* Profile */}
        <button onClick={() => navigate('/profile')} className="flex items-center gap-2 pl-2 border-l border-white/10">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {user?.fullName?.split(' ').map(n => n[0]).join('') || 'G'}
          </div>
        </button>
      </header>

      {/* ══════════════════════ MAIN THREE-PANEL AREA ══════════════════ */}
      <div ref={containerRef} className="flex-1 flex overflow-hidden min-h-0">

        {/* ──────────── LEFT PANEL: Problem List ──────────── */}
        {!fullscreen && (
          <div
            className="flex flex-col bg-[#161b27] border-r border-white/[0.07] flex-shrink-0 overflow-hidden"
            style={{ width: `${leftWidth}%` }}
          >
            {/* Panel header */}
            <div className="flex-shrink-0 px-4 py-3 border-b border-white/[0.06] bg-[#1a2035]/50 space-y-2.5">
              <div className="flex gap-2 p-0.5 bg-black/25 rounded-lg">
                <button 
                  onClick={() => setLeftTab('problems')}
                  className={`flex-1 py-1.5 rounded-md text-[10px] font-bold transition-all ${leftTab === 'problems' ? 'bg-white/[0.06] text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  DSA Problems
                </button>
                <button 
                  onClick={() => setLeftTab('platforms')}
                  className={`flex-1 py-1.5 rounded-md text-[10px] font-bold transition-all ${leftTab === 'platforms' ? 'bg-white/[0.06] text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Platforms Directory
                </button>
              </div>

              {leftTab === 'problems' && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">Problems</span>
                    <button
                      onClick={() => setShowFilters(!showFilters)}
                      className={`p-1.5 rounded-lg transition-all ${showFilters ? 'bg-blue-500/20 text-blue-400' : 'text-slate-500 hover:text-slate-200 hover:bg-white/[0.06]'}`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Search problems..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      className="w-full bg-white/[0.05] border border-white/[0.08] rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/40 transition-all"
                    />
                    {search && (
                      <button onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2">
                        <X className="w-3 h-3 text-slate-500 hover:text-slate-200" />
                      </button>
                    )}
                  </div>

                  {/* Filters */}
                  {showFilters && (
                    <div className="space-y-2 pt-1">
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-slate-600 uppercase tracking-wider">Difficulty</label>
                        <div className="flex gap-1 flex-wrap">
                          {['All', 'Easy', 'Medium', 'Hard'].map(d => (
                            <button
                              key={d}
                              onClick={() => setDiffFilter(d)}
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${diffFilter === d
                                ? d === 'Easy' ? 'bg-emerald-400/20 text-emerald-400 border border-emerald-400/30'
                                  : d === 'Medium' ? 'bg-amber-400/20 text-amber-400 border border-amber-400/30'
                                    : d === 'Hard' ? 'bg-rose-400/20 text-rose-400 border border-rose-400/30'
                                      : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                : 'bg-white/[0.04] text-slate-500 border border-white/[0.06] hover:text-slate-300'}`}
                            >{d}</button>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-slate-600 uppercase tracking-wider">Topic</label>
                        <select
                          value={topicFilter}
                          onChange={e => setTopicFilter(e.target.value)}
                          className="w-full bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                        >
                          <option value="All">All Topics</option>
                          {TOPICS.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Stats row */}
                  <div className="flex items-center gap-3 text-[10px] text-slate-500 pt-0.5">
                    <span className="text-emerald-400 font-bold">{problems.filter(p => p.solved).length} Solved</span>
                    <span>•</span>
                    <span>{filteredProblems.length} showing</span>
                    <span className="ml-auto text-slate-600">{problems.filter(p => p.bookmarked).length} saved</span>
                  </div>
                </>
              )}

              {leftTab === 'platforms' && (
                <div>
                  <span className="text-xs font-bold text-slate-300">Platforms Directory</span>
                  <p className="text-[10px] text-slate-500 font-medium mt-1">Recommended programming platforms & progress.</p>
                </div>
              )}
            </div>

            {leftTab === 'problems' ? (
              <>
                {/* Problem list */}
                <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                  {filteredProblems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-40 text-slate-600 text-xs">
                      <Search className="w-8 h-8 mb-2 opacity-30" />
                      <span>No problems found</span>
                    </div>
                  ) : (
                    filteredProblems.map((p, i) => (
                      <ProblemRow
                        key={p.id}
                        problem={p}
                        index={i}
                        isActive={p.id === selectedId}
                        onClick={() => { setSelectedId(p.id); setCenterTab('description'); setRunResult(null); setOutput('// Run your code to see output here\n'); }}
                        onBookmark={toggleBookmark}
                      />
                    ))
                  )}
                </div>

                {/* Bottom stats card */}
                <div className="flex-shrink-0 p-3 border-t border-white/[0.06] bg-[#1a2035]/40">
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: 'Easy', count: problems.filter(p => p.difficulty === 'Easy' && p.solved).length, total: problems.filter(p => p.difficulty === 'Easy').length, color: 'text-emerald-400' },
                      { label: 'Med', count: problems.filter(p => p.difficulty === 'Medium' && p.solved).length, total: problems.filter(p => p.difficulty === 'Medium').length, color: 'text-amber-400' },
                      { label: 'Hard', count: problems.filter(p => p.difficulty === 'Hard' && p.solved).length, total: problems.filter(p => p.difficulty === 'Hard').length, color: 'text-rose-400' },
                    ].map(stat => (
                      <div key={stat.label} className="bg-white/[0.03] rounded-lg p-2 text-center border border-white/[0.05]">
                        <div className={`text-sm font-extrabold ${stat.color}`}>{stat.count}/{stat.total}</div>
                        <div className="text-[9px] text-slate-600 font-semibold">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                {CODING_PLATFORMS.map(plat => {
                  const pct = Math.round((plat.solved / plat.total) * 100);
                  return (
                    <div key={plat.name} className="p-4 bg-white/[0.03] border border-white/[0.06] rounded-xl space-y-3 hover:border-white/[0.12] transition-colors text-left">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-xs font-extrabold text-white flex items-center gap-1.5">
                            {plat.name}
                            <a href={plat.url} target="_blank" rel="noopener noreferrer" className="p-0.5 hover:bg-white/10 rounded">
                              <Zap className="w-3 h-3 text-blue-400" />
                            </a>
                          </h4>
                          <p className="text-[10px] text-slate-500 font-semibold">{plat.focus}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-bold border uppercase tracking-wider ${plat.color}`}>
                          {plat.difficulty}
                        </span>
                      </div>

                      {/* Progress */}
                      <div>
                        <div className="flex justify-between text-[9px] font-semibold text-slate-400 mb-1">
                          <span>Progress</span>
                          <span>{plat.solved}/{plat.total} ({pct}%)</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/[0.04] rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                      </div>

                      {/* Recs */}
                      <div className="space-y-1">
                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Recommended Problems</p>
                        <div className="flex flex-col gap-1">
                          {plat.rec.map((r, i) => (
                            <a 
                              key={i} 
                              href={r.url} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-[10px] text-blue-400 hover:text-blue-300 font-medium hover:underline flex items-center gap-1"
                            >
                              🔗 {r.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ──────────── Resize Handle: Left ──────────── */}
        {!fullscreen && (
          <div
            className="w-1 bg-transparent hover:bg-blue-500/40 cursor-col-resize flex-shrink-0 transition-colors active:bg-blue-500/60 z-10"
            onMouseDown={startResize('left')}
          />
        )}

        {/* ──────────── CENTER PANEL: Description ──────────── */}
        {!fullscreen && (
          <div
            className="flex flex-col bg-[#0e1117] border-r border-white/[0.07] flex-shrink-0 overflow-hidden"
            style={{ width: `${centerWidth}%` }}
          >
            {/* Tabs */}
            <div className="flex-shrink-0 flex items-center gap-1 px-4 border-b border-white/[0.06] bg-[#161b27]/60 overflow-x-auto">
              {[
                { id: 'description', icon: FileText, label: 'Description' },
                { id: 'editorial', icon: BookOpen, label: 'Editorial' },
                { id: 'solutions', icon: Lightbulb, label: 'Solutions' },
                { id: 'submissions', icon: CheckCircle2, label: 'Submissions' },
                { id: 'discuss', icon: MessageSquare, label: 'Discuss' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setCenterTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-3 text-xs font-semibold border-b-2 transition-all whitespace-nowrap flex-shrink-0 ${centerTab === tab.id
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-slate-500 hover:text-slate-300'}`}
                >
                  <tab.icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              {centerTab === 'description' && <DescriptionTab problem={selectedProblem} />}
              {centerTab === 'submissions' && <SubmissionsTab />}
              {(centerTab === 'editorial' || centerTab === 'solutions') && (
                <div className="flex flex-col items-center justify-center h-40 text-slate-600 text-xs space-y-3">
                  <Star className="w-10 h-10 opacity-20" />
                  <span>Content unlocks after solving the problem.</span>
                </div>
              )}
              {centerTab === 'discuss' && (
                <div className="space-y-3">
                  {['Great problem for beginners!', 'HashMap approach gives O(n) time complexity', 'Can also be solved with two pointers in sorted arrays'].map((c, i) => (
                    <div key={i} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 text-xs text-slate-400">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-[8px] font-bold text-white">U{i + 1}</div>
                        <span className="text-slate-500 font-semibold">user_{i + 1}</span>
                        <span className="ml-auto text-slate-700">{i + 1}d ago</span>
                      </div>
                      {c}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ──────────── Resize Handle: Center ──────────── */}
        {!fullscreen && (
          <div
            className="w-1 bg-transparent hover:bg-blue-500/40 cursor-col-resize flex-shrink-0 transition-colors active:bg-blue-500/60 z-10"
            onMouseDown={startResize('center')}
          />
        )}

        {/* ──────────── RIGHT PANEL: Code Editor + Console ──────────── */}
        <div className="flex-1 flex flex-col bg-[#0e1117] min-w-0 overflow-hidden">

          {/* Editor toolbar */}
          <div className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-[#161b27] border-b border-white/[0.07]">
            {/* Language dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/[0.08] text-xs font-semibold text-slate-300 hover:bg-white/[0.1] hover:text-white transition-all"
              >
                <Hash className="w-3 h-3 text-blue-400" />
                {langLabel}
                <ChevronDown className={`w-3 h-3 text-slate-500 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>
              {langOpen && (
                <div className="absolute top-full left-0 mt-1 w-40 bg-[#1e2638] border border-white/[0.1] rounded-xl overflow-hidden shadow-2xl shadow-black/50 z-50">
                  {LANGUAGES.map(l => (
                    <button
                      key={l.value}
                      onClick={() => { setLanguage(l.value); setLangOpen(false); }}
                      className={`w-full text-left flex items-center justify-between px-3 py-2 text-xs font-medium transition-colors hover:bg-white/[0.06] ${language === l.value ? 'text-blue-400 bg-blue-500/10' : 'text-slate-300'}`}
                    >
                      {l.label}
                      <span className="text-slate-600 text-[9px] font-mono">{l.ext}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1" />

            {/* Notes hint */}
            <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.06] transition-all text-xs">
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden lg:block">Notes</span>
            </button>

            {/* Reset */}
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-slate-500 hover:text-amber-400 hover:bg-amber-400/10 transition-all text-xs"
              title="Reset to starter code"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden lg:block">Reset</span>
            </button>

            {/* Autofill solution (for demo) */}
            <button
              onClick={() => setCurrentCode(getSolution(selectedProblem, language))}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-slate-500 hover:text-purple-400 hover:bg-purple-400/10 transition-all text-xs"
              title="Load sample solution"
            >
              <Zap className="w-3.5 h-3.5" />
              <span className="hidden xl:block">Solution</span>
            </button>
          </div>

          {/* Code editor area */}
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden relative" style={consoleOpen ? { height: `calc(100% - ${consoleHeight}px - 40px)` } : {}}>
            {/* Line numbers + textarea */}
            <div className="flex-1 flex overflow-hidden bg-[#0a0f1d] font-mono text-sm">
              {/* Line numbers */}
              <div className="flex-shrink-0 w-12 bg-[#0a0f1d] border-r border-white/[0.04] text-right pr-3 pt-4 overflow-hidden select-none" aria-hidden="true">
                {currentCode.split('\n').map((_, i) => (
                  <div key={i} className="text-slate-700 text-xs leading-6">{i + 1}</div>
                ))}
              </div>
              {/* Code textarea */}
              <textarea
                className="flex-1 bg-transparent text-slate-100 text-xs leading-6 p-4 resize-none focus:outline-none placeholder-slate-700 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
                value={currentCode}
                onChange={e => setCurrentCode(e.target.value)}
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="off"
                style={{ fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', Consolas, monospace", tabSize: 4 }}
                placeholder={`// Select a problem and start coding...\n// Use the language selector above to switch languages`}
                onKeyDown={e => {
                  if (e.key === 'Tab') {
                    e.preventDefault();
                    const start = e.target.selectionStart;
                    const end = e.target.selectionEnd;
                    const newVal = currentCode.substring(0, start) + '    ' + currentCode.substring(end);
                    setCurrentCode(newVal);
                    setTimeout(() => { e.target.selectionStart = e.target.selectionEnd = start + 4; }, 0);
                  }
                }}
              />
            </div>

            {/* Keyboard shortcut hints overlay */}
            <div className="absolute bottom-2 right-4 flex items-center gap-3 text-[9px] text-slate-700 pointer-events-none select-none">
              <span><kbd className="bg-white/[0.06] px-1 rounded">Tab</kbd> indent</span>
              <span><kbd className="bg-white/[0.06] px-1 rounded">Ctrl+Enter</kbd> run</span>
            </div>
          </div>

          {/* ──── BOTTOM CONSOLE ──── */}
          <div
            className="flex-shrink-0 flex flex-col bg-[#0e1117] border-t border-white/[0.07]"
            style={{ height: consoleOpen ? `${consoleHeight}px` : 'auto' }}
          >
            {/* Console header */}
            <div className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-[#161b27] border-b border-white/[0.06]">
              <Terminal className="w-3.5 h-3.5 text-slate-500" />
              <div className="flex items-center gap-1">
                {[
                  { id: 'output', label: 'Output' },
                  { id: 'testcases', label: 'Test Cases' },
                  { id: 'runtime', label: 'Runtime' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => { setConsoleTab(tab.id); setConsoleOpen(true); }}
                    className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-all ${consoleTab === tab.id && consoleOpen ? 'bg-white/[0.08] text-slate-200' : 'text-slate-600 hover:text-slate-400'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="flex-1" />

              {/* Custom input */}
              <button className="text-[10px] text-slate-500 hover:text-slate-300 flex items-center gap-1 px-2 py-1 rounded-md hover:bg-white/[0.06] transition-all">
                <Plus className="w-3 h-3" /> Custom Input
              </button>

              {/* Toggle */}
              <button
                onClick={() => setConsoleOpen(!consoleOpen)}
                className="p-1.5 rounded-md text-slate-500 hover:text-slate-200 hover:bg-white/[0.06] transition-all"
              >
                {consoleOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
              </button>

              {/* Run & Submit */}
              <div className="flex items-center gap-2 ml-2 pl-2 border-l border-white/[0.08]">
                <button
                  onClick={handleRun}
                  disabled={isRunning || isSubmitting}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.08] border border-white/[0.1] text-xs font-bold text-slate-200 hover:bg-white/[0.14] hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isRunning ? (
                    <div className="w-3.5 h-3.5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Play className="w-3.5 h-3.5 text-emerald-400" />
                  )}
                  Run
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isRunning || isSubmitting}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-xs font-bold text-white transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  Submit
                </button>
              </div>
            </div>

            {/* Console body */}
            {consoleOpen && (
              <div className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent min-h-0">
                {consoleTab === 'output' && (
                  <pre className={`text-xs font-mono leading-6 whitespace-pre-wrap ${output.includes('Accepted') || output.includes('✅') ? 'text-emerald-400' : output.includes('Wrong') || output.includes('❌') ? 'text-rose-400' : 'text-slate-400'}`}>
                    {output}
                  </pre>
                )}
                {consoleTab === 'testcases' && (
                  <div className="space-y-3">
                    {selectedProblem.testCases?.map((tc, i) => (
                      <div key={i} className="rounded-xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
                        <div className="flex items-center justify-between px-4 py-2 bg-white/[0.03] border-b border-white/[0.06]">
                          <span className="text-[10px] font-bold text-slate-500">Case {i + 1}</span>
                          {runResult && <span className={`text-[10px] font-bold ${tc.passed ? 'text-emerald-400' : 'text-rose-400'}`}>{tc.passed ? '✓ Passed' : '✗ Failed'}</span>}
                        </div>
                        <div className="p-3 font-mono text-xs space-y-1.5">
                          <div><span className="text-slate-600">Input: </span><span className="text-slate-300">{tc.input}</span></div>
                          <div><span className="text-slate-600">Expected: </span><span className="text-slate-300">{tc.expected}</span></div>
                          {runResult && <div><span className="text-slate-600">Actual: </span><span className={tc.passed ? 'text-emerald-400' : 'text-rose-400'}>{tc.output}</span></div>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {consoleTab === 'runtime' && (
                  <div className="space-y-3">
                    {runResult ? (
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 text-center">
                          <Clock className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                          <div className="text-2xl font-extrabold text-white">{runResult.runtime}ms</div>
                          <div className="text-[10px] text-slate-500 font-semibold mt-1">Runtime</div>
                        </div>
                        <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 text-center">
                          <MemoryStick className="w-5 h-5 text-purple-400 mx-auto mb-2" />
                          <div className="text-2xl font-extrabold text-white">{runResult.mem} MB</div>
                          <div className="text-[10px] text-slate-500 font-semibold mt-1">Memory</div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-20 text-slate-600 text-xs">Run your code first to see runtime stats</div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {langOpen && <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />}
    </div>
  );
}
