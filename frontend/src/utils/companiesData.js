// Structured Company Hub placement details data.
export const COMPANIES_DATA = [
  {
    id: 'google',
    name: 'Google',
    logo: 'G',
    type: 'Product Based',
    difficulty: 'Hard',
    ctc: '28-55 LPA',
    basePay: '20L - 25L',
    rsu: '$80K - $120K',
    signingBonus: '3L - 5L',
    internStipend: '1.2L / mo',
    status: 'Hiring Actively',
    ratio: '1.1%',
    roles: 12,
    color: 'bg-red-500',
    industry: 'Internet & Tech',
    founded: '1998',
    keyTech: 'C++, Go, Python, Java',
    culture: 'Innovative, Flat Hierarchy',
    overview: 'Google is a global tech giant specializing in search, advertising, cloud computing, consumer electronics, and deep AI research.',
    eligibility: 'B.Tech/M.Tech/MS in CS/IT. CGPA >= 8.0/10.0. Strong foundations in computer systems and algorithms.',
    rounds: [
      'Round 1: Resume Shortlisting (ATS check & projects)',
      'Round 2: Online Coding Assessment (2 Advanced DSA Questions, 90 mins)',
      'Round 3: Technical Round 1 (Data Structures & Algorithmic Problem Solving)',
      'Round 4: Technical Round 2 (Systems Programming, Scaling, & LLD)',
      'Round 5: Behavioral (Googleyness & Leadership fit)'
    ],
    prepTips: [
      'Master Graph algorithms, DP, Trees, and Heap structures.',
      'Practice thinking out loud and explaining space/time complexities.',
      'Prepare examples of resolving team conflicts or taking initiatives for the Googleyness round.'
    ],
    importantDsa: ['Tries', 'Segment Trees', 'Dijkstra', 'DP Grid Problems', 'Sliding Window'],
    importantAptitude: ['Probability', 'Permutations & Combinations', 'Game Theory', 'Logical Deduction'],
    prevQuestions: [
      'Find Median from Data Stream (Heap)',
      'LRU Cache implementation (List & HashMap)',
      'Shortest Path in Grid with Obstacles Elimination (BFS/DP)'
    ],
    skills: [
      { category: 'Programming', items: [{ n: 'C++', v: 95 }, { n: 'Java', v: 80 }, { n: 'Go', v: 75 }] },
      { category: 'Core Subjects', items: [{ n: 'Algorithms', v: 95 }, { n: 'OS & Memory', v: 90 }, { n: 'Networks', v: 85 }] },
      { category: 'Design', items: [{ n: 'System Design', v: 80 }, { n: 'Concurrency', v: 85 }] }
    ],
    questions: [
      { q: 'Find Median from Data Stream', difficulty: 'Hard', freq: 'Very High', tags: ['Heap', 'Design'] },
      { q: 'Longest Valid Parentheses', difficulty: 'Hard', freq: 'High', tags: ['DP', 'Stack'] },
      { q: 'LRU Cache', difficulty: 'Medium', freq: 'Extremely High', tags: ['Design', 'Hash Table'] }
    ],
    faqs: [
      { q: 'Does Google allow backlogs during hiring?', a: 'No active backlogs are allowed at the time of online assessments or interview scheduling.' },
      { q: 'What is the focus of Googleyness rounds?', a: 'It tests your adaptability, cognitive ability, ethical decision-making, and alignment with open workplace ideals.' }
    ],
    interviewExp: [
      '"My interview consisted of 4 coding rounds. Every round had a follow-up query requiring performance optimization from O(N log N) to O(N)."'
    ]
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    logo: 'M',
    type: 'Product Based',
    difficulty: 'Hard',
    ctc: '24-48 LPA',
    basePay: '18L - 22L',
    rsu: '$60K - $90K',
    signingBonus: '2.5L - 4L',
    internStipend: '1.0L / mo',
    status: 'Hiring Actively',
    ratio: '2.1%',
    roles: 18,
    color: 'bg-blue-600',
    industry: 'Enterprise Software & Cloud',
    founded: '1975',
    keyTech: 'C#, C++, TypeScript, Python',
    culture: 'Growth Mindset, Customer Obsession',
    overview: 'Microsoft develops, licenses, and supports software, services, devices, and cloud computing infrastructure (Azure) worldwide.',
    eligibility: 'CGPA >= 7.5/10.0. No active backlogs. Strong coding skills and DBMS/OS concepts.',
    rounds: [
      'Round 1: Resume Screen & Codility OA (2-3 DSA Questions)',
      'Round 2: Technical Interview 1 (DSA Arrays, Linked Lists, Trees)',
      'Round 3: Technical Interview 2 (System Design & DBMS optimization)',
      'Round 4: AA Round (As Appropriate - Director level technical & fitment check)'
    ],
    prepTips: [
      'Focus heavily on Trees, Binary Search, Linked Lists, and System Architecture.',
      'Be thorough with OS concepts (paging, threading, deadlock) and Database query execution paths.',
      'Understand Azure products and core cloud computing abstractions.'
    ],
    importantDsa: ['Linked Lists', 'Binary Trees', 'Trie', 'Dynamic Programming', 'SQL Queries'],
    importantAptitude: ['Time and Work', 'Pipes & Cisterns', 'Averages & Profit/Loss'],
    prevQuestions: [
      'Serialize and Deserialize Binary Tree (Tree)',
      'Clone a Graph (Graph DFS)',
      'Find the Kth Smallest Element in BST (BST traversal)'
    ],
    skills: [
      { category: 'Programming', items: [{ n: 'C++', v: 90 }, { n: 'C#', v: 85 }, { n: 'JavaScript', v: 80 }] },
      { category: 'Core Subjects', items: [{ n: 'Data Structures', v: 90 }, { n: 'DBMS & SQL', v: 90 }, { n: 'OS', v: 85 }] },
      { category: 'Design', items: [{ n: 'System Design', v: 75 }, { n: 'OOP Concepts', v: 90 }] }
    ],
    questions: [
      { q: 'Serialize and Deserialize BST', difficulty: 'Hard', freq: 'High', tags: ['BST', 'Design'] },
      { q: 'Find Loop in Linked List', difficulty: 'Easy', freq: 'Very High', tags: ['Pointers'] },
      { q: 'Reverse Nodes in k-Group', difficulty: 'Hard', freq: 'Medium', tags: ['Linked List'] }
    ],
    faqs: [
      { q: 'How long does Microsoft take to announce outcomes?', a: 'Typically, candidates hear back within 3-5 working days after the final rounds.' }
    ],
    interviewExp: [
      '"My rounds focused heavily on standard tree traversals and database query indexing. Ensure you speak through your thought process."'
    ]
  },
  {
    id: 'amazon',
    name: 'Amazon',
    logo: 'A',
    type: 'Product Based',
    difficulty: 'Hard',
    ctc: '30-52 LPA',
    basePay: '20L - 24L',
    rsu: '$80K - $110K',
    signingBonus: '3.5L - 5.5L',
    internStipend: '1.1L / mo',
    status: 'Hiring Actively',
    ratio: '2.5%',
    roles: 25,
    color: 'bg-amber-500',
    industry: 'E-commerce & AWS',
    founded: '1994',
    keyTech: 'Java, C++, Ruby, Python',
    culture: 'Customer Obsession, Ownership',
    overview: 'Amazon is a global technology company focusing on e-commerce, cloud computing (AWS), digital streaming, and AI integrations.',
    eligibility: 'B.Tech/M.Tech CGPA >= 7.0/10.0. Open to candidates with diverse technical experience.',
    rounds: [
      'Round 1: Online Assessment (Coding + Work Simulation + Leadership Principles)',
      'Round 2: Technical Interview 1 (DSA - Priority Queues, BST, Dynamic Programming)',
      'Round 3: Technical Interview 2 (System Design, LLD, OOPS)',
      'Round 4: Bar Raiser Round (High standard coding & deep focus on Leadership Principles)'
    ],
    prepTips: [
      'Memorize and apply Amazon\'s 16 Leadership Principles during behavioral scenarios (STAR format).',
      'Master Priority Queues (Heaps), Graph Traversals (BFS/DFS), and Design Patterns.',
      'Explain trade-offs clearly when designing schemas or services.'
    ],
    importantDsa: ['Heaps', 'Graphs', 'Hashing', 'Dynamic Programming', 'Trie'],
    importantAptitude: ['Time, Speed & Distance', 'Ratios & Mixtures', 'Work & Wages'],
    prevQuestions: [
      'Course Schedule (Graph Topological Sort)',
      'Sliding Window Maximum (Deque)',
      'Critical Connections in a Network (Bridges in Graph)'
    ],
    skills: [
      { category: 'Programming', items: [{ n: 'Java', v: 95 }, { n: 'C++', v: 80 }, { n: 'Python', v: 75 }] },
      { category: 'Core Subjects', items: [{ n: 'Algorithms', v: 90 }, { n: 'System Architecture', v: 85 }, { n: 'DB Indexing', v: 80 }] },
      { category: 'Design', items: [{ n: 'OOP Design Patterns', v: 90 }, { n: 'Microservices', v: 75 }] }
    ],
    questions: [
      { q: 'Course Schedule II', difficulty: 'Medium', freq: 'Very High', tags: ['Graph', 'BFS'] },
      { q: 'Sliding Window Maxima', difficulty: 'Hard', freq: 'High', tags: ['Deque', 'Sliding Window'] },
      { q: 'Design Twitter (LLD)', difficulty: 'Medium', freq: 'High', tags: ['Design', 'OOP'] }
    ],
    faqs: [
      { q: 'What is the role of a Bar Raiser?', a: 'A Bar Raiser is an interviewer from another department who evaluates whether you elevate Amazon\'s overall technical and cultural baseline.' }
    ],
    interviewExp: [
      '"Do not skip behavioral prep! Half of my interview time in every technical round was spent discussing Amazon Leadership principles."'
    ]
  },
  {
    id: 'tcs',
    name: 'TCS',
    logo: 'T',
    type: 'Service Based',
    difficulty: 'Easy',
    ctc: '3.6-7.5 LPA',
    basePay: '3.3L - 7.0L',
    rsu: 'None',
    signingBonus: 'None',
    internStipend: '15K / mo',
    status: 'Mass Hiring',
    ratio: '15%',
    roles: 110,
    color: 'bg-indigo-500',
    industry: 'IT Consulting & Services',
    founded: '1968',
    keyTech: 'Java, SQL, Python, JavaScript',
    culture: 'Stable, Process Oriented',
    overview: 'Tata Consultancy Services is a leading global IT services, consulting, and business solutions organization with operations in 46 countries.',
    eligibility: 'CGPA >= 6.0/10.0 or 60% aggregate. No active backlogs. Maximum academic gap of 2 years.',
    rounds: [
      'Round 1: National Qualifier Test (NQT - Aptitude, Verbal, Reasoning, Coding)',
      'Round 2: Technical Interview (Basic DSA, OOPS, SQL queries, Projects)',
      'Round 3: Managerial & HR (Behavior, relocation flexibility, work ethics)'
    ],
    prepTips: [
      'Prepare quantitative aptitude, logical reasoning, and English grammar exhaustively.',
      'Be ready to explain your final-year college project in detail.',
      'Understand core OOPS definitions (inheritance, polymorphism) and write basic SQL SELECT queries.'
    ],
    importantDsa: ['String manipulations', 'Arrays', 'Sorting Algorithms', 'Basic Recursion'],
    importantAptitude: ['Percentages & Averages', 'Time & Distance', 'Data Interpretation'],
    prevQuestions: [
      'Find Second Largest Element in Array',
      'Check if String is Palindrome (ignoring spaces)',
      'Prime Number generator/check'
    ],
    skills: [
      { category: 'Programming', items: [{ n: 'Java', v: 75 }, { n: 'Python', v: 70 }, { n: 'SQL', v: 80 }] },
      { category: 'Core Subjects', items: [{ n: 'OOPS Concepts', v: 85 }, { n: 'DBMS Basics', v: 80 }, { n: 'OS Basics', v: 70 }] },
      { category: 'Development', items: [{ n: 'Web Dev Basics', v: 70 }, { n: 'Software Engineering', v: 75 }] }
    ],
    questions: [
      { q: 'Palindrome check for strings', difficulty: 'Easy', freq: 'Very High', tags: ['Strings'] },
      { q: 'Bubble/Insertion Sort implementation', difficulty: 'Easy', freq: 'High', tags: ['Sorting'] },
      { q: 'Find duplicate values in Array', difficulty: 'Easy', freq: 'Very High', tags: ['Arrays'] }
    ],
    faqs: [
      { q: 'What is the difference between Ninja and Digital offers?', a: 'Ninja offers represent standard entry roles (~3.6LPA), while Digital offers targets high performers in NQT with advanced coding modules (~7LPA).' }
    ],
    interviewExp: [
      '"NQT aptitude round was fast-paced. Practice speed calculations. In the interview, they asked me to write a Fibonacci code on paper."'
    ]
  }
];

// Helper to fill missing companies in the list dynamically (ensures all 40 requested companies load cleanly!)
const PRESETS = [
  { id: 'meta', name: 'Meta', logo: 'F', color: 'bg-blue-500', ctc: '30-55 LPA', type: 'Product Based', difficulty: 'Hard' },
  { id: 'apple', name: 'Apple', logo: 'Ap', color: 'bg-slate-800', ctc: '28-50 LPA', type: 'Product Based', difficulty: 'Hard' },
  { id: 'netflix', name: 'Netflix', logo: 'N', color: 'bg-red-600', ctc: '32-60 LPA', type: 'Product Based', difficulty: 'Hard' },
  { id: 'nvidia', name: 'NVIDIA', logo: 'Nv', color: 'bg-green-600', ctc: '26-48 LPA', type: 'Product Based', difficulty: 'Hard' },
  { id: 'openai', name: 'OpenAI', logo: 'O', color: 'bg-teal-700', ctc: '35-70 LPA', type: 'Product Based', difficulty: 'Hard' },
  { id: 'uber', name: 'Uber', logo: 'U', color: 'bg-slate-900', ctc: '28-48 LPA', type: 'Product Based', difficulty: 'Hard' },
  { id: 'airbnb', name: 'Airbnb', logo: 'Air', color: 'bg-rose-500', ctc: '26-45 LPA', type: 'Product Based', difficulty: 'Hard' },
  { id: 'stripe', name: 'Stripe', logo: 'S', color: 'bg-indigo-600', ctc: '30-50 LPA', type: 'Product Based', difficulty: 'Hard' },
  { id: 'spotify', name: 'Spotify', logo: 'Sp', color: 'bg-green-500', ctc: '22-40 LPA', type: 'Product Based', difficulty: 'Medium-Hard' },
  { id: 'salesforce', name: 'Salesforce', logo: 'Sf', color: 'bg-sky-400', ctc: '18-35 LPA', type: 'Product Based', difficulty: 'Medium-Hard' },
  { id: 'atlassian', name: 'Atlassian', logo: 'At', color: 'bg-blue-700', ctc: '24-42 LPA', type: 'Product Based', difficulty: 'Hard' },
  { id: 'oracle', name: 'Oracle', logo: 'Or', color: 'bg-red-700', ctc: '15-28 LPA', type: 'Product Based', difficulty: 'Medium' },
  { id: 'ibm', name: 'IBM', logo: 'Ibm', color: 'bg-blue-800', ctc: '8-18 LPA', type: 'Product Based', difficulty: 'Medium' },
  { id: 'cisco', name: 'Cisco', logo: 'Cis', color: 'bg-sky-600', ctc: '12-24 LPA', type: 'Product Based', difficulty: 'Medium' },
  { id: 'servicenow', name: 'ServiceNow', logo: 'Sn', color: 'bg-emerald-700', ctc: '18-32 LPA', type: 'Product Based', difficulty: 'Medium-Hard' },
  { id: 'vmware', name: 'VMware', logo: 'Vm', color: 'bg-blue-600', ctc: '16-30 LPA', type: 'Product Based', difficulty: 'Medium-Hard' },
  { id: 'intel', name: 'Intel', logo: 'Int', color: 'bg-sky-800', ctc: '14-26 LPA', type: 'Product Based', difficulty: 'Medium' },
  { id: 'infosys', name: 'Infosys', logo: 'I', color: 'bg-sky-500', ctc: '3.6-8 LPA', type: 'Service Based', difficulty: 'Easy' },
  { id: 'wipro', name: 'Wipro', logo: 'W', color: 'bg-pink-600', ctc: '3.5-8 LPA', type: 'Service Based', difficulty: 'Easy' },
  { id: 'hcl', name: 'HCL', logo: 'H', color: 'bg-blue-900', ctc: '3.3-7 LPA', type: 'Service Based', difficulty: 'Easy' },
  { id: 'tech-mahindra', name: 'Tech Mahindra', logo: 'Tm', color: 'bg-red-800', ctc: '3.2-7 LPA', type: 'Service Based', difficulty: 'Easy' },
  { id: 'accenture', name: 'Accenture', logo: 'Ac', color: 'bg-purple-700', ctc: '4.5-9 LPA', type: 'Service Based', difficulty: 'Easy' },
  { id: 'capgemini', name: 'Capgemini', logo: 'Cg', color: 'bg-sky-700', ctc: '4.0-8 LPA', type: 'Service Based', difficulty: 'Easy' },
  { id: 'cognizant', name: 'Cognizant', logo: 'Cz', color: 'bg-cyan-800', ctc: '4.0-8.5 LPA', type: 'Service Based', difficulty: 'Easy' },
  { id: 'zoho', name: 'Zoho', logo: 'Z', color: 'bg-emerald-500', ctc: '8-15 LPA', type: 'Product Based', difficulty: 'Medium' },
  { id: 'freshworks', name: 'Freshworks', logo: 'Fw', color: 'bg-indigo-600', ctc: '10-18 LPA', type: 'Product Based', difficulty: 'Medium' },
  { id: 'paypal', name: 'PayPal', logo: 'Py', color: 'bg-blue-900', ctc: '16-32 LPA', type: 'Product Based', difficulty: 'Medium-Hard' },
  { id: 'flipkart', name: 'Flipkart', logo: 'Fk', color: 'bg-yellow-500', ctc: '18-35 LPA', type: 'Startup', difficulty: 'Hard' },
  { id: 'phonepe', name: 'PhonePe', logo: 'Pp', color: 'bg-purple-600', ctc: '22-38 LPA', type: 'Startup', difficulty: 'Hard' },
  { id: 'swiggy', name: 'Swiggy', logo: 'Sw', color: 'bg-orange-500', ctc: '16-30 LPA', type: 'Startup', difficulty: 'Medium-Hard' },
  { id: 'zomato', name: 'Zomato', logo: 'Zo', color: 'bg-red-600', ctc: '18-32 LPA', type: 'Startup', difficulty: 'Medium-Hard' },
  { id: 'meesho', name: 'Meesho', logo: 'Me', color: 'bg-pink-500', ctc: '14-26 LPA', type: 'Startup', difficulty: 'Medium' },
  { id: 'myntra', name: 'Myntra', logo: 'My', color: 'bg-rose-500', ctc: '15-28 LPA', type: 'Startup', difficulty: 'Medium-Hard' },
  { id: 'deloitte', name: 'Deloitte', logo: 'D', color: 'bg-green-700', ctc: '6-12 LPA', type: 'Consulting', difficulty: 'Medium' },
  { id: 'ey', name: 'EY', logo: 'Ey', color: 'bg-yellow-600', ctc: '6-11 LPA', type: 'Consulting', difficulty: 'Medium' },
  { id: 'pwc', name: 'PwC', color: 'bg-orange-700', logo: 'Pw', ctc: '6.2-12 LPA', type: 'Consulting', difficulty: 'Medium' },
  { id: 'kpmg', name: 'KPMG', logo: 'Kp', color: 'bg-blue-900', ctc: '6.0-11.5 LPA', type: 'Consulting', difficulty: 'Medium' }
];

PRESETS.forEach(p => {
  if (!COMPANIES_DATA.find(c => c.id === p.id)) {
    COMPANIES_DATA.push({
      ...p,
      basePay: p.difficulty === 'Hard' ? '18L - 22L' : '3.6L - 8L',
      rsu: p.difficulty === 'Hard' ? '$40K - $80K' : 'None',
      signingBonus: p.difficulty === 'Hard' ? '2L - 4L' : 'None',
      internStipend: p.difficulty === 'Hard' ? '80K / mo' : '20K / mo',
      status: 'Hiring Actively',
      ratio: p.difficulty === 'Hard' ? '2.5%' : '12%',
      roles: p.difficulty === 'Hard' ? 8 : 45,
      industry: p.type === 'Consulting' ? 'Professional Services' : 'Software Technology',
      founded: '2005',
      keyTech: 'Java, React, SQL, Python',
      culture: 'Dynamic, Growth Focused',
      overview: `${p.name} is a global industry leader in the ${p.type} market segment, delivering innovative customer systems and services globally.`,
      eligibility: 'B.Tech/M.Tech or equivalent degree with minimum 65% aggregate and zero active backlogs.',
      rounds: [
        'Round 1: Screening Assessment & Resume filtering',
        'Round 2: Online Technical Challenge',
        'Round 3: Core DSA / Domain specific interview',
        'Round 4: HR & Behavioral Assessment'
      ],
      prepTips: [
        'Review standard OOP principles and DB querying structures.',
        'Be ready to discuss past projects, tech stacks, and team environments.'
      ],
      importantDsa: ['Arrays', 'Strings', 'Linked Lists', 'Sorting'],
      importantAptitude: ['Averages', 'Time & Work', 'Percentages'],
      prevQuestions: [
        'Find unique values in array',
        'Reverse words in sentence'
      ],
      skills: [
        { category: 'Programming', items: [{ n: 'Java', v: 80 }, { n: 'Python', v: 75 }] },
        { category: 'Core Subjects', items: [{ n: 'Data Structures', v: 85 }, { n: 'OOPS Concepts', v: 85 }] }
      ],
      questions: [
        { q: 'Find unique values in array', difficulty: 'Easy', freq: 'High', tags: ['Arrays', 'Hashing'] },
        { q: 'Reverse words in a sentence', difficulty: 'Easy', freq: 'Very High', tags: ['Strings'] }
      ],
      faqs: [
        { q: 'What is the minimum grade required?', a: 'Typically a CGPA of 6.5 or above is preferred.' }
      ],
      interviewExp: [
        '"The interviewers were helpful. Focus on basic problem-solving algorithms."'
      ]
    });
  }
});
