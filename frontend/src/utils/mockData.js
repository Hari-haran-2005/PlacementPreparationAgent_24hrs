// Mock Data for AI Placement Preparation Agent

export const MOCK_DASHBOARD = {
  welcomeMessage: "Ready to level up your placement preparation today? Let's trace your weekly targets.",
  overallProgress: 72, // 72%
  resumeScore: 85,
  aptitudeScore: 78,
  codingScore: 65,
  interviewScore: 80,
  recentActivities: [
    { id: 1, type: "coding", title: "Solved 'Two Sum' (Easy)", date: "Today, 10:30 AM", status: "Success" },
    { id: 2, type: "resume", title: "Resume Uploaded & Analyzed", date: "Yesterday, 4:15 PM", status: "Completed" },
    { id: 3, type: "aptitude", title: "Completed 'Logical Reasoning' Test", date: "2 days ago", status: "Score: 16/20" },
    { id: 4, type: "interview", title: "Mock Interview: Software Engineer", date: "3 days ago", status: "Score: 78%" }
  ],
  weeklyActivity: [
    { day: "Mon", coding: 2, aptitude: 5, interviews: 0 },
    { day: "Tue", coding: 4, aptitude: 10, interviews: 1 },
    { day: "Wed", coding: 1, aptitude: 8, interviews: 0 },
    { day: "Thu", coding: 5, aptitude: 15, interviews: 1 },
    { day: "Fri", coding: 3, aptitude: 12, interviews: 2 },
    { day: "Sat", coding: 6, aptitude: 20, interviews: 1 },
    { day: "Sun", coding: 4, aptitude: 18, interviews: 0 }
  ]
};

export const MOCK_APTITUDE_CATEGORIES = [
  { id: "quant", name: "Quantitative Aptitude", icon: "Calculator", desc: "Test your mathematical skills including numbers, algebra, and geometry." },
  { id: "logical", name: "Logical Reasoning", icon: "BrainCircuit", desc: "Evaluate your problem-solving, sequence analysis, and deductive skills." },
  { id: "verbal", name: "Verbal Ability", icon: "Languages", desc: "Improve your vocabulary, grammar structure, and comprehension skills." }
];

export const MOCK_APTITUDE_QUESTIONS = {
  quant: [
    {
      id: 1,
      question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
      options: ["120 meters", "150 meters", "180 meters", "324 meters"],
      correctIndex: 1,
      explanation: "Speed = 60 * (5/18) m/s = 50/3 m/s. Length of train = Speed * Time = (50/3) * 9 = 150 meters."
    },
    {
      id: 2,
      question: "A, B and C can do a piece of work in 20, 30 and 60 days respectively. In how many days can A do the work if he is assisted by B and C on every third day?",
      options: ["12 days", "15 days", "16 days", "18 days"],
      correctIndex: 1,
      explanation: "Work done by A in 2 days = 2 * (1/20) = 1/10. Work done by A, B, C on 3rd day = 1/20 + 1/30 + 1/60 = 6/60 = 1/10. Work done in 3 days = 1/10 + 1/10 = 1/5. Hence, 5 * 3 = 15 days."
    },
    {
      id: 3,
      question: "If a person sells an article for $360, gaining 20% profit, what was the cost price of the article?",
      options: ["$280", "$300", "$320", "$340"],
      correctIndex: 1,
      explanation: "Cost Price = Selling Price / (1 + Profit%) = 360 / 1.2 = $300."
    }
  ],
  logical: [
    {
      id: 1,
      question: "Look at this series: 2, 1, (1/2), (1/4), ... What number should come next?",
      options: ["1/3", "1/8", "2/8", "1/16"],
      correctIndex: 1,
      explanation: "This is a simple division series; each number is one-half of the previous number."
    },
    {
      id: 2,
      question: "Point A is 10m North of Point B. Point C is 10m East of Point B. Point D is 10m South of Point C. In which direction is Point D with respect to Point B?",
      options: ["East", "South-East", "South", "North-East"],
      correctIndex: 1,
      explanation: "From B, C is East. From C, D is South (moving downwards). A vector from B to D would point East and South, meaning South-East."
    }
  ],
  verbal: [
    {
      id: 1,
      question: "Find the synonym of the word: 'AMBIGUOUS'",
      options: ["Clear", "Vague", "Determined", "Treacherous"],
      correctIndex: 1,
      explanation: "'Ambiguous' means open to more than one interpretation; not having one obvious meaning. Hence, 'Vague' is the closest synonym."
    },
    {
      id: 2,
      question: "Identify the grammatically correct sentence from the following options:",
      options: [
        "Each of the students have completed their assignment.",
        "Each of the students has completed their assignment.",
        "Each of the students has completed his or her assignment.",
        "Each of the students have completed his or her assignment."
      ],
      correctIndex: 2,
      explanation: "'Each' is a singular pronoun and takes a singular verb ('has') and singular possessives ('his or her')."
    }
  ]
};

export const MOCK_CODING_PROBLEMS = [
{
  "id": "longest-substring",
  "title": "Longest Substring Without Repeating Characters",
  "difficulty": "Medium",
  "category": "Strings",
  "solveCount": "900K",
  "description": "Given a string s, find the length of the longest substring without repeating characters.",
  "constraints": "0 <= s.length <= 5 * 10^4",
  "languages": {
    "javascript": {
      "stub": "function lengthOfLongestSubstring(s) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def lengthOfLongestSubstring(s): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: int lengthOfLongestSubstring(string s) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "s = \"abcabcbb\"",
      "expected": "3",
      "output": "3",
      "passed": true
    }
  ]
},
{
  "id": "contains-duplicate",
  "title": "Contains Duplicate",
  "difficulty": "Easy",
  "category": "HashSet",
  "solveCount": "1.5M",
  "description": "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
  "constraints": "1 <= nums.length <= 10^5",
  "languages": {
    "javascript": {
      "stub": "function containsDuplicate(nums) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def containsDuplicate(nums): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: bool containsDuplicate(vector<int>& nums) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "nums = [1,2,3,1]",
      "expected": "true",
      "output": "true",
      "passed": true
    }
  ]
},
{
  "id": "group-anagrams",
  "title": "Group Anagrams",
  "difficulty": "Medium",
  "category": "HashMap",
  "solveCount": "700K",
  "description": "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
  "constraints": "1 <= strs.length <= 10^4",
  "languages": {
    "javascript": {
      "stub": "function groupAnagrams(strs) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def groupAnagrams(strs): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: vector<vector<string>> groupAnagrams(vector<string>& strs) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
      "expected": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]",
      "output": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]",
      "passed": true
    }
  ]
},
{
  "id": "implement-queue-stacks",
  "title": "Implement Queue using Stacks",
  "difficulty": "Easy",
  "category": "Queue",
  "solveCount": "400K",
  "description": "Implement a first in first out (FIFO) queue using only two stacks.",
  "constraints": "1 <= x <= 9, At most 100 calls will be made.",
  "languages": {
    "javascript": {
      "stub": "class MyQueue {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "class MyQueue: pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class MyQueue {};",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "[\"MyQueue\", \"push\", \"push\", \"peek\", \"pop\", \"empty\"]\n[[], [1], [2], [], [], []]",
      "expected": "[null, null, null, 1, 1, false]",
      "output": "[null, null, null, 1, 1, false]",
      "passed": true
    }
  ]
},
{
  "id": "reverse-linked-list",
  "title": "Reverse Linked List",
  "difficulty": "Easy",
  "category": "Linked List",
  "solveCount": "1.8M",
  "description": "Given the head of a singly linked list, reverse the list, and return the reversed list.",
  "constraints": "The number of nodes in the list is the range [0, 5000].",
  "languages": {
    "javascript": {
      "stub": "function reverseList(head) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def reverseList(head): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: ListNode* reverseList(ListNode* head) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "head = [1,2,3,4,5]",
      "expected": "[5,4,3,2,1]",
      "output": "[5,4,3,2,1]",
      "passed": true
    }
  ]
},
{
  "id": "max-depth-tree",
  "title": "Maximum Depth of Binary Tree",
  "difficulty": "Easy",
  "category": "Tree",
  "solveCount": "1.1M",
  "description": "Given the root of a binary tree, return its maximum depth.",
  "constraints": "The number of nodes in the tree is in the range [0, 10^4].",
  "languages": {
    "javascript": {
      "stub": "function maxDepth(root) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def maxDepth(root): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: int maxDepth(TreeNode* root) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "root = [3,9,20,null,null,15,7]",
      "expected": "3",
      "output": "3",
      "passed": true
    }
  ]
},
{
  "id": "clone-graph",
  "title": "Clone Graph",
  "difficulty": "Medium",
  "category": "Graph",
  "solveCount": "500K",
  "description": "Return a deep copy (clone) of a graph.",
  "constraints": "The number of nodes in the graph is in the range [0, 100].",
  "languages": {
    "javascript": {
      "stub": "function cloneGraph(node) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def cloneGraph(node): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: Node* cloneGraph(Node* node) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "adjList = [[2,4],[1,3],[2,4],[1,3]]",
      "expected": "[[2,4],[1,3],[2,4],[1,3]]",
      "output": "[[2,4],[1,3],[2,4],[1,3]]",
      "passed": true
    }
  ]
},
{
  "id": "kth-largest",
  "title": "Kth Largest Element in an Array",
  "difficulty": "Medium",
  "category": "Heap",
  "solveCount": "800K",
  "description": "Given an integer array nums and an integer k, return the kth largest element in the array.",
  "constraints": "1 <= k <= nums.length <= 10^5",
  "languages": {
    "javascript": {
      "stub": "function findKthLargest(nums, k) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def findKthLargest(nums, k): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: int findKthLargest(vector<int>& nums, int k) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "nums = [3,2,1,5,6,4], k = 2",
      "expected": "5",
      "output": "5",
      "passed": true
    }
  ]
},
{
  "id": "binary-search",
  "title": "Binary Search",
  "difficulty": "Easy",
  "category": "Binary Search",
  "solveCount": "1.9M",
  "description": "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.",
  "constraints": "1 <= nums.length <= 10^4",
  "languages": {
    "javascript": {
      "stub": "function search(nums, target) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def search(nums, target): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: int search(vector<int>& nums, int target) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "nums = [-1,0,3,5,9,12], target = 9",
      "expected": "4",
      "output": "4",
      "passed": true
    }
  ]
},
{
  "id": "sliding-window-max",
  "title": "Sliding Window Maximum",
  "difficulty": "Hard",
  "category": "Sliding Window",
  "solveCount": "450K",
  "description": "You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. Return the max sliding window.",
  "constraints": "1 <= nums.length <= 10^5",
  "languages": {
    "javascript": {
      "stub": "function maxSlidingWindow(nums, k) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def maxSlidingWindow(nums, k): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: vector<int> maxSlidingWindow(vector<int>& nums, int k) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
      "expected": "[3,3,5,5,6,7]",
      "output": "[3,3,5,5,6,7]",
      "passed": true
    }
  ]
},
{
  "id": "climbing-stairs",
  "title": "Climbing Stairs",
  "difficulty": "Easy",
  "category": "DP",
  "solveCount": "2.1M",
  "description": "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
  "constraints": "1 <= n <= 45",
  "languages": {
    "javascript": {
      "stub": "function climbStairs(n) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def climbStairs(n): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: int climbStairs(int n) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "n = 2",
      "expected": "2",
      "output": "2",
      "passed": true
    }
  ]
},
{
  "id": "jump-game",
  "title": "Jump Game",
  "difficulty": "Medium",
  "category": "Greedy",
  "solveCount": "950K",
  "description": "You are given an integer array nums. You are initially positioned at the arrays first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise.",
  "constraints": "1 <= nums.length <= 10^4",
  "languages": {
    "javascript": {
      "stub": "function canJump(nums) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def canJump(nums): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: bool canJump(vector<int>& nums) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "nums = [2,3,1,1,4]",
      "expected": "true",
      "output": "true",
      "passed": true
    }
  ]
},
{
  "id": "permutations",
  "title": "Permutations",
  "difficulty": "Medium",
  "category": "Backtracking",
  "solveCount": "800K",
  "description": "Given an array nums of distinct integers, return all the possible permutations. You can return the answer in any order.",
  "constraints": "1 <= nums.length <= 6",
  "languages": {
    "javascript": {
      "stub": "function permute(nums) {}",
      "sampleSolution": ""
    },
    "python": {
      "stub": "def permute(nums): pass",
      "sampleSolution": ""
    },
    "cpp": {
      "stub": "class Solution { public: vector<vector<int>> permute(vector<int>& nums) {} };",
      "sampleSolution": ""
    }
  },
  "testCases": [
    {
      "input": "nums = [1,2,3]",
      "expected": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
      "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
      "passed": true
    }
  ]
},

  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    category: "Arrays",
    solveCount: "1.2M",
    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
    constraints: "• 2 <= nums.length <= 10^4\n• -10^9 <= nums[i] <= 10^9\n• -10^9 <= target <= 10^9",
    languages: {
      javascript: {
        stub: "function twoSum(nums, target) {\n    // Write your code here\n    \n}",
        sampleSolution: "function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const complement = target - nums[i];\n        if (map.has(complement)) {\n            return [map.get(complement), i];\n        }\n        map.set(nums[i], i);\n    }\n    return [];\n}"
      },
      python: {
        stub: "def twoSum(nums: List[int], target: int) -> List[int]:\n    # Write your code here\n    pass",
        sampleSolution: "def twoSum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        complement = target - num\n        if complement in seen:\n            return [seen[complement], i]\n        seen[num] = i\n    return []"
      },
      cpp: {
        stub: "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Write your code here\n        \n    }\n};",
        sampleSolution: "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> m;\n        for (int i = 0; i < nums.size(); i++) {\n            int complement = target - nums[i];\n            if (m.find(complement) != m.end()) {\n                return {m[complement], i};\n            }\n            m[nums[i]] = i;\n        }\n        return {};\n    }\n};"
      }
    },
    testCases: [
      { input: "nums = [2,7,11,15], target = 9", expected: "[0,1]", output: "[0,1]", passed: true },
      { input: "nums = [3,2,4], target = 6", expected: "[1,2]", output: "[1,2]", passed: true }
    ]
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Medium",
    category: "Stacks",
    solveCount: "850K",
    description: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.",
    constraints: "• 1 <= s.length <= 10^4\n• s consists of parentheses only '()[]{}'",
    languages: {
      javascript: {
        stub: "function isValid(s) {\n    // Write your code here\n    \n}",
        sampleSolution: "function isValid(s) {\n    const stack = [];\n    const map = { ')': '(', '}': '{', ']': '[' };\n    for (let char of s) {\n        if (char === '(' || char === '{' || char === '[') {\n            stack.push(char);\n        } else {\n            if (stack.pop() !== map[char]) return false;\n        }\n    }\n    return stack.length === 0;\n}"
      },
      python: {
        stub: "def isValid(s: str) -> bool:\n    # Write your code here\n    pass",
        sampleSolution: "def isValid(s):\n    stack = []\n    mapping = {')': '(', '}': '{', ']': '['}\n    for char in s:\n        if char in mapping.values():\n            stack.append(char)\n        elif char in mapping:\n            if not stack or stack.pop() != mapping[char]:\n                return False\n    return len(stack) == 0"
      }
    },
    testCases: [
      { input: 's = "()"', expected: "true", output: "true", passed: true },
      { input: 's = "()[]{}"', expected: "true", output: "true", passed: true },
      { input: 's = "(]"', expected: "false", output: "false", passed: true }
    ]
  },
  {
    id: "lru-cache",
    title: "LRU Cache",
    difficulty: "Hard",
    category: "Design",
    solveCount: "210K",
    description: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.\n\nImplement the `LRUCache` class:\n• `LRUCache(int capacity)` Initialize the LRU cache with positive size capacity.\n• `int get(int key)` Return the value of the key if the key exists, otherwise return -1.\n• `void put(int key, int value)` Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity, evict the least recently used key.",
    constraints: "• 1 <= capacity <= 3000\n• 0 <= key <= 10^4\n• 0 <= value <= 10^5\n• At most 2 * 10^5 calls will be made to get and put.",
    languages: {
      javascript: {
        stub: "class LRUCache {\n    constructor(capacity) {\n        \n    }\n    get(key) {\n        \n    }\n    put(key, value) {\n        \n    }\n}",
        sampleSolution: "class LRUCache {\n    constructor(capacity) {\n        this.capacity = capacity;\n        this.cache = new Map();\n    }\n    get(key) {\n        if (!this.cache.has(key)) return -1;\n        const val = this.cache.get(key);\n        this.cache.delete(key);\n        this.cache.set(key, val);\n        return val;\n    }\n    put(key, value) {\n        if (this.cache.has(key)) {\n            this.cache.delete(key);\n        } else if (this.cache.size >= this.capacity) {\n            const firstKey = this.cache.keys().next().value;\n            this.cache.delete(firstKey);\n        }\n        this.cache.set(key, value);\n    }\n}"
      }
    },
    testCases: [
      { input: '["LRUCache","put","put","get","put","get","put","get","get","get"], [[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]', expected: "[null,null,null,1,null,-1,null,-1,3,4]", output: "[null,null,null,1,null,-1,null,-1,3,4]", passed: true }
    ]
  }
];

export const MOCK_RESUME_CHECKLIST = [
  { id: "contact", label: "Contact Details & Socials (LinkedIn/GitHub)", found: true, scoreContribution: 10 },
  { id: "skills", label: "Structured Technical Skills Section", found: true, scoreContribution: 20 },
  { id: "education", label: "Education (Degree, GPA, Batch Year)", found: true, scoreContribution: 15 },
  { id: "experience", label: "Work Experience or Internships", found: true, scoreContribution: 20 },
  { id: "projects", label: "Technical Projects with Source Code links", found: false, scoreContribution: 25 },
  { id: "formatting", label: "Consistent Layout, Font & File Type", found: true, scoreContribution: 10 }
];

export const MOCK_RESUME_KEYWORDS = {
  missing: ["Kubernetes", "System Design", "Unit Testing", "CI/CD Pipeline", "Docker"],
  found: ["React.js", "Vite", "JavaScript", "Tailwind CSS", "Node.js", "REST APIs", "SQL", "Git"]
};

export const MOCK_INTERVIEW_SESSIONS = {
  roles: [
    { id: "software-engineer", name: "Software Engineer", desc: "Core algorithms, DSA, and backend system logic." },
    { id: "frontend-developer", name: "Frontend Developer", desc: "HTML, CSS, modern JavaScript, frameworks (React/Vue), and UI/UX." },
    { id: "data-analyst", name: "Data Analyst", desc: "Statistics, database query setups (SQL), and analytics." }
  ],
  questions: {
    "software-engineer": [
      { id: 1, text: "Explain the difference between a process and a thread. When would you use which?" },
      { id: 2, text: "Describe what happens under the hood when you type 'google.com' in the browser and hit enter." },
      { id: 3, text: "What is time complexity, and why is it important in algorithm design?" }
    ],
    "frontend-developer": [
      { id: 1, text: "What is the virtual DOM in React and how does it optimize page renders?" },
      { id: 2, text: "Explain CSS box-sizing. What is the difference between content-box and border-box?" },
      { id: 3, text: "How do you optimize a React web application for performance and fast initial load?" }
    ],
    "data-analyst": [
      { id: 1, text: "What is the difference between INNER JOIN and LEFT JOIN in SQL?" },
      { id: 2, text: "Explain what a P-value represents in statistical hypothesis testing." },
      { id: 3, text: "How would you handle missing or null data values in a large dataset?" }
    ]
  }
};

export const MOCK_USER_PROFILE = {
  fullName: "Hariharan S",
  email: "hariharan@gmail.com",
  targetRole: "Software Engineer",
  targetCompanies: ["Google", "Microsoft", "Amazon", "Atlassian"],
  skills: ["React.js", "JavaScript", "Node.js", "Python", "SQL", "Tailwind CSS", "Git"],
  joinedDate: "July 2026"
};
