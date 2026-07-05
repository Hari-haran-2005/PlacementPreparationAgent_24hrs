import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, CornerDownLeft, MessageSquare, Trash2 } from 'lucide-react';

const SUGGESTIONS = [
  { text: '📚 Explain DSA Trees', query: 'Can you explain Binary Trees and BST?' },
  { text: '📄 Resume ATS Tips', query: 'How do I optimize my resume for ATS check?' },
  { text: '⏰ 8-Week Study Plan', query: 'Give me a study plan for my placements.' },
  { text: '🏢 Crack FAANG Companies', query: 'What is the selection process for Google and Amazon?' },
  { text: '🔢 Aptitude Shortcuts', query: 'Show me shortcuts for Time and Work aptitude problems.' }
];

const INITIAL_MESSAGE = {
  sender: 'bot',
  text: "Hello! I am your AI Placement Prep Coach. Ask me anything about coding, DSA, resumes, aptitude, or company-specific strategies! 🚀",
  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
};

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('chatbotHistory');
      return saved ? JSON.parse(saved) : [INITIAL_MESSAGE];
    } catch (e) {
      return [INITIAL_MESSAGE];
    }
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
    localStorage.setItem('chatbotHistory', JSON.stringify(messages));
  }, [messages, isTyping]);

  const handleClearChat = () => {
    setMessages([INITIAL_MESSAGE]);
    localStorage.removeItem('chatbotHistory');
  };

  const handleSend = async (textToSend) => {
    const query = textToSend.trim();
    if (!query) return;

    // Add user message
    const userMsg = {
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      let reply = "";
      const lower = query.toLowerCase();

      if (lower.includes('tree') || lower.includes('dsa') || lower.includes('data structure') || lower.includes('graph')) {
        reply = `**Data Structures & Algorithms (DSA) Coach:**\n\nFor placements, focus on these top concepts:\n1. **Binary Search Tree (BST)**: Understand insertion, deletion, and inorder traversals (which print values in sorted order!).\n2. **Graphs**: Master BFS, DFS, and Dijkstra's algorithm. Most FAANG companies test grid paths or connectivity.\n3. **Dynamic Programming**: Practice *Climbing Stairs*, *LCS*, and *0/1 Knapsack*.\n\n*Tip*: When writing solutions, write out edge cases (e.g. null inputs, negative sizes) first to impress interviewers.`;
      } else if (lower.includes('resume') || lower.includes('ats')) {
        reply = `**Resume Optimization Tips:**\n\n1. **ATS Compatibility**: Use a single-column, clean layout. Avoid using image headers or text boxes as parser readers skip them.\n2. **Quantify Achievements**: Use the X-Y-Z formula: "Accomplished [X] as measured by [Y], by doing [Z]". (e.g., 'Optimized database indexing to decrease response latency by 20%').\n3. **Keywords**: Blend skills (React, Node, SQL, Docker, AWS) into your experience narratives.`;
      } else if (lower.includes('study plan') || lower.includes('roadmap') || lower.includes('week')) {
        reply = `**8-Week Career Placement Study Plan:**\n\n* **Weeks 1-2**: Master Arrays, Strings, Searching & Sorting algorithms. Solve 15 LeetCode Easy-Mediums.\n* **Weeks 3-4**: Deep dive into LinkedLists, Stacks, Queues, and Trees. Start basic SQL querying practice.\n* **Weeks 5-6**: Study System Design basics (databases, caching, load balancers) & OOP Principles (SOLID).\n* **Weeks 7-8**: Solve company-specific past questions, optimize resume draft, and execute 3-5 Mock Interviews.`;
      } else if (lower.includes('google') || lower.includes('amazon') || lower.includes('faang') || lower.includes('microsoft')) {
        reply = `**Cracking Tier-1 Tech (Google, Microsoft, Amazon):**\n\n* **Amazon**: Master their 16 Leadership Principles (Ownership, Customer Obsession). Prepare behavioral answers in STAR format.\n* **Google**: Focus on rigorous algorithmic depth. You must explain time/space complexity before coding.\n* **Microsoft**: Expect strong focus on OS, threading, DBMS indexing, and core DSA traversals.`;
      } else if (lower.includes('aptitude') || lower.includes('time') || lower.includes('work')) {
        reply = `**Aptitude Quick Formulas & Shortcuts:**\n\n* **Time & Work**: If A does a job in X days and B in Y days, together they take \`(X * Y) / (X + Y)\` days.\n* **Time, Speed & Distance**: Convert km/hr to m/s by multiplying by \`5/18\`.\n* **Probability**: Master conditional distributions and permutations/combinations.`;
      } else if (lower.includes('interview') || lower.includes('tell me about')) {
        reply = `**Behavioral Interview Tips:**\n\nUse the **STAR** structure:\n* **S**ituation: Set the context of the project/task.\n* **T**ask: State the goal or issue you had to solve.\n* **A**ction: Detail what YOU did (tools used, decisions made).\n* **R**esult: Highlight metrics (e.g. reduced load time, finished 2 days early).`;
      } else if (lower.includes('java')) {
        reply = `**Java Interview Focus Areas:**\n\n1. **OOP Concepts**: Abstraction, Encapsulation, Polymorphism, Inheritance.\n2. **Collections Framework**: HashMap vs ConcurrentHashMap, ArrayList vs LinkedList.\n3. **Multithreading**: Thread lifecycle, synchronized keyword, ExecutorService.\n4. **JVM Internals**: Garbage Collection, Memory Management.`;
      } else if (lower.includes('react')) {
        reply = `**React.js Key Interview Topics:**\n\n1. **Hooks**: useState, useEffect, useContext, useMemo, useCallback.\n2. **Virtual DOM**: How reconciliation works and the diffing algorithm.\n3. **State Management**: Redux, Context API, Zustand.\n4. **Performance Optimization**: Lazy loading, code splitting, memoization.`;
      } else if (lower.includes('dbms') || lower.includes('sql')) {
        reply = `**DBMS & SQL Essentials:**\n\n1. **ACID Properties**: Atomicity, Consistency, Isolation, Durability.\n2. **Normalization**: 1NF, 2NF, 3NF, BCNF.\n3. **Joins**: INNER, LEFT, RIGHT, FULL OUTER.\n4. **Indexing**: Clustered vs Non-clustered index, B-Trees.`;
      } else if (lower.includes('os') || lower.includes('operating system')) {
        reply = `**Operating System Core Concepts:**\n\n1. **Process Management**: Processes vs Threads, CPU Scheduling (FCFS, SJF, RR).\n2. **Concurrency**: Deadlocks, Mutex, Semaphores, Producer-Consumer problem.\n3. **Memory Management**: Paging, Segmentation, Virtual Memory, Thrashing.`;
      } else if (lower.includes('cn') || lower.includes('network')) {
        reply = `**Computer Networks Important Topics:**\n\n1. **OSI Model**: The 7 layers and their functions.\n2. **Protocols**: TCP vs UDP, HTTP vs HTTPS, DNS, FTP.\n3. **IP Addressing**: IPv4 vs IPv6, Subnetting, MAC Addresses.\n4. **Routing**: Distance Vector, Link State routing algorithms.`;
      } else {
        reply = `I can help you build your placement strategy. Try asking me:\n\n* "How do I start preparing for DSA?"\n* "Give me top interview questions for Java/Python"\n* "What is the recruitment process of TCS & Infosys?"`;
      }

      setMessages(prev => [...prev, {
        sender: 'bot',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend(input);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50 animate-bounce"
        aria-label="Toggle chatbot"
      >
        {isOpen ? <X className="w-6 h-6 text-white" /> : <MessageSquare className="w-6 h-6 text-white" />}
      </button>

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-8 w-[380px] h-[550px] bg-white rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden z-50 animate-in fade-in zoom-in duration-200">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm leading-tight">PrepAgent AI Coach</h3>
                <span className="text-[10px] text-blue-200 flex items-center gap-1 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Active Assistant
                </span>
              </div>
            </div>
            <div className="flex gap-1">
              <button onClick={handleClearChat} title="Clear Chat" className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4 text-blue-100" />
              </button>
              <button onClick={() => setIsOpen(false)} title="Close" className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex gap-2.5 max-w-[85%] ${m.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white ${m.sender === 'user' ? 'bg-indigo-600' : 'bg-slate-700'}`}>
                  {m.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>
                <div>
                  <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${m.sender === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none font-medium'}`} style={{ whiteSpace: 'pre-line' }}>
                    {m.text}
                  </div>
                  <span className="text-[9px] font-bold text-slate-400 mt-1 block px-1">{m.time}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 max-w-[85%]">
                <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center text-white">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          {messages.length === 1 && !isTyping && (
            <div className="p-3 bg-white border-t border-slate-100 flex flex-col gap-1.5">
              <span className="text-[9px] font-extrabold uppercase text-slate-400 tracking-wider px-1">Quick Queries</span>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(s.query)}
                    className="text-[10px] font-bold text-slate-600 hover:text-indigo-600 bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-lg hover:border-indigo-200 hover:bg-indigo-50 transition-colors"
                  >
                    {s.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Form */}
          <div className="p-4 bg-white border-t border-slate-100 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask a placement query..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-700"
            />
            <button
              onClick={() => handleSend(input)}
              disabled={!input.trim()}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl transition-colors shadow-md shadow-indigo-500/10"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      )}
    </>
  );
}
