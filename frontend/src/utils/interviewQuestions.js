// AI Interview Coach question bank datasets.

// 1. DYNAMICALLY GENERATED 100 HR QUESTIONS
const HR_TOPICS = [
  {
    category: "Tell me about yourself & Background",
    questions: [
      { q: "Tell me about yourself.", a: "Walk through your resume chronologically. Focus on technical milestones, key projects, and explain why you are passionate about software development.", t: "Keep it under 2 minutes. Use the Present-Past-Future framework." },
      { q: "Walk me through your resume.", a: "Highlight your key achievements, major projects, and academic highlights without reading line by line.", t: "Spend 30 seconds on education, 1 minute on projects, and 30 seconds on goals." },
      { q: "What motivated you to choose engineering?", a: "Explain a personal hook or problem that got you interested in building software.", t: "Sound genuine. Avoid generic 'I liked computers' answers." },
      { q: "Where do you see yourself in 5 years?", a: "Describe your path toward becoming a Senior Engineer or technical architect, driving product decisions.", t: "Show commitment to technical mastery rather than management too early." },
      { q: "Why did you choose your specific college major?", a: "Discuss how the coursework aligns with structural problem solving and programming interests.", t: "Connect major subjects to practical engineering." },
      { q: "What are your hobbies outside of coding?", a: "Mention activities that show team participation, focus, or continuous learning (e.g. chess, sports, reading).", t: "Keep it brief. Shows you are a well-rounded individual." },
      { q: "How do you stay updated with tech trends?", a: "Mention tech blogs, newsletters, tech podcasts, and building pet projects.", t: "Name specific resources like Hacker News, Dev.to, or GitHub trending." },
      { q: "What is your dream work environment?", a: "Discuss collaborative environments that value high code standards, mentorship, and ownership.", t: "Align with the culture of the target company." },
      { q: "What role does technology play in your daily life?", a: "Share how automation or software solutions simplify your personal workflows.", t: "Shows product mindset." },
      { q: "Tell me about an interesting article you read recently.", a: "Summarize a recent technical development (e.g. LLM optimization, database replication).", t: "Demonstrates intellectual curiosity." }
    ]
  },
  {
    category: "Strengths & Talent",
    questions: [
      { q: "What is your greatest technical strength?", a: "Detail your comfort in debugging, system modeling, or writing clean OOP code.", t: "Back it up with a brief project example." },
      { q: "What is your greatest soft skill strength?", a: "Discuss empathy, active listening, or technical writing/documentation capabilities.", t: "Important for collaborative development." },
      { q: "How do you handle ambiguous requirements?", a: "Explain how you ask clarifying questions and build rapid prototypes to validate design assumptions.", t: "Demonstrates software maturity." },
      { q: "Tell me about a time you picked up a new technology quickly.", a: "Discuss learning a framework or database in a short span for a hackathon or college project.", t: "Highlight your learning methodology." },
      { q: "How do you prioritize multiple tasks under tight deadlines?", a: "Discuss Eisenhower matrix or standard sprint task priority models.", t: "Mention project trackers like Jira or Trello." },
      { q: "What makes you a good team player?", a: "Mention code review support, pair programming, and documentation sharing.", t: "Emphasize collaboration over individual speed." },
      { q: "How do you ensure code quality in your projects?", a: "Discuss writing unit tests, using linters, and getting peer code reviews.", t: "Highlights engineering standards." },
      { q: "What is your approach to solving complex problems?", a: "Discuss breaking problems down into smaller components and dry-running test cases.", t: "Focus on structured reasoning." },
      { q: "Describe your work ethic.", a: "Focus on diligence, curiosity, and completing tasks with high quality.", t: "Give a concrete example of staying late or refactoring code." },
      { q: "How do you handle working with non-technical team members?", a: "Explain how you translate technical terminology into business value or user scenarios.", t: "Shows high emotional intelligence (EQ)." }
    ]
  },
  {
    category: "Weaknesses & Areas of Growth",
    questions: [
      { q: "What is your greatest weakness?", a: "Discuss getting overly detail-oriented during refactoring or having difficulty delegating in group projects, and how you work around it.", t: "Show self-awareness and active steps to improve." },
      { q: "What SDE skill are you looking to improve next?", a: "Mention wanting to learn cloud deployments (Docker/AWS) or system architecture patterns.", t: "Frame it as a desire for growth." },
      { q: "Have you ever struggled with public speaking?", a: "Explain how you improved by participating in project demos and presentation challenges.", t: "Shows actionable improvement." },
      { q: "How do you handle constructive criticism?", a: "Value reviews as opportunities to fix architectural errors or design mistakes.", t: "Never get defensive." },
      { q: "What is a technical mistake you made and what did you learn?", a: "Explain a bug you introduced (e.g. n+1 query) and how you debugged and fixed it.", t: "Take full responsibility." },
      { q: "How do you handle code reviews that reject your code?", a: "Acknowledge the feedback, pair with the reviewer to understand, and update the PR.", t: "Collaborative mindset." },
      { q: "Do you ever find it hard to say no to requests?", a: "Explain how you are learning to align task requests with sprint capacities.", t: "Shows boundary management." },
      { q: "How do you deal with imposter syndrome?", a: "Focus on incremental learning, tracking daily achievements, and asking for help.", t: "Realistic and professional." },
      { q: "What is your biggest regret in your college project choices?", a: "Discuss wanting to have integrated database indexing or automated testing sooner.", t: "Shows engineering insight." },
      { q: "Have you ever had to work on a boring project?", a: "Discuss finding optimization challenges or writing automation scripts to make it interesting.", t: "Focus on initiative." }
    ]
  },
  {
    category: "Leadership & Initiative",
    questions: [
      { q: "Describe a time you led a group project.", a: "Discuss delegating tasks based on team strengths, running daily syncs, and completing the delivery on time.", t: "Focus on coordination and enabling team success." },
      { q: "How do you resolve conflicts within a project team?", a: "Facilitate direct, professional discussions on technical trade-offs based on benchmarks.", t: "Emphasize resolving issues objectively." },
      { q: "Tell me about a time you took the initiative.", a: "Discuss refactoring a slow codebase or setting up Git workflows for a college project.", t: "Highlight proactive steps." },
      { q: "How do you mentor junior team members?", a: "Discuss creating documentation, walkthrough sessions, and performing constructive code reviews.", t: "Shows leadership capacity." },
      { q: "What is your approach to dividing tasks in a hackathon?", a: "Align tasks with individual expertise (e.g. backend to database experts, frontend to UI designer).", t: "Focus on efficiency." },
      { q: "How do you keep team members motivated during tight deadlines?", a: "Acknowledge progress, set intermediate milestones, and clarify the impact of the final output.", t: "Highlights soft skills." },
      { q: "Describe a time you proposed a new idea that was adopted.", a: "Discuss pitching a framework shift or database change based on performance benchmarks.", t: "Back it with data." },
      { q: "How do you handle a team member who is not performing?", a: "Have a private discussion, identify hurdles, and offer support or simplified tasks.", t: "Emphasize empathy and support." },
      { q: "What does leadership mean to you in an engineering context?", a: "Providing clear technical directions, removing roadblocks, and maintaining team quality standards.", t: "Professional definition." },
      { q: "Describe a time you had to make a decision without all the information.", a: "Discuss building a quick MVP or proof of concept to gather empirical data.", t: "Focus on logical risk mitigation." }
    ]
  },
  {
    category: "Conflict Resolution",
    questions: [
      { q: "Tell me about a conflict you had with a teammate.", a: "Discuss disagreeing on database schema design, running benchmarks, and settling on the optimized design objectively.", t: "Focus on technical conflict resolved professionally." },
      { q: "How do you handle a teammate who refuses to write tests?", a: "Explain how automated tests protect their code from breaking and offer to pair program.", t: "Shows collaboration." },
      { q: "Have you ever had to work with a difficult partner?", a: "Focus on setting clear task contracts, communicating in writing, and delivering your commitments.", t: "Professional focus." },
      { q: "How do you react when someone takes credit for your work?", a: "Have a private conversation to align on contribution highlights during team reviews.", t: "Calm and mature." },
      { q: "What do you do if you disagree with your manager/coordinator?", a: "Present data, trade-off analysis, and benchmarks, but support the final decision.", t: "Disagree and commit." },
      { q: "How do you resolve diverging opinions on tech stacks?", a: "Create a matrix of pros/cons, learning curves, and benchmark performance.", t: "Objective evaluation." },
      { q: "Have you ever had to deliver bad news to your team?", a: "Communicate early, present alternative solutions, and ask for collective ideas.", t: "Shows transparency." },
      { q: "How do you handle peer review feedback you disagree with?", a: "Ask for clarification in comment threads or hop on a call to review trade-offs.", t: "Keep it technical." },
      { q: "Describe a time your team failed a deadline.", a: "Acknowledge the bottleneck, run a retrospective, and set buffer times for future milestones.", t: "Focus on post-mortem learning." },
      { q: "How do you maintain a positive relationship with teammates?", a: "Engage in pair programming, celebrate milestones, and respect work hours.", t: "Build trust." }
    ]
  },
  {
    category: "Working Under Pressure & Adaptability",
    questions: [
      { q: "How do you handle high pressure environments?", a: "Break down deliverables into daily checkpoints, stay calm, and focus on one task at a time.", t: "Highlights emotional stability." },
      { q: "Tell me about a time a major bug occurred close to a release.", a: "Isolate the commit diff, roll back if necessary, write a hotfix patch, and deploy securely.", t: "Shows production-ready thinking." },
      { q: "How do you react when requirements change mid-project?", a: "Assess the scope impact, discuss timeline adjustment with stakeholders, and update task assignments.", t: "Agile mindset." },
      { q: "How do you manage stress during exam/placement periods?", a: "Create a structured study checklist, sleep well, and set dedicated prep sessions.", t: "Shows discipline." },
      { q: "Describe a time you had to learn a completely new tool in 48 hours.", a: "Utilize official quickstarts, build a simple hello-world API, and read stackoverflow debugging templates.", t: "Action-oriented learning." },
      { q: "How do you handle a production server crash scenario?", a: "Check error logs (stderr), verify DB connection status, restart daemon, and configure auto-restart alerts.", t: "Infrastructure mindset." },
      { q: "What do you do when you are stuck on a bug for 5 hours?", a: "Take a brief break, use log statements or debugger, check standard assumptions, or explain it to a peer (rubber duck debugging).", t: "Methodical debugging." },
      { q: "How do you handle workload shifts?", a: "Renegotiate deadlines for low priority tasks and focus on critical bottlenecks.", t: "Effective organization." },
      { q: "Describe a time you worked on a project with a very tight deadline.", a: "Scoped down the features to a minimal working version (MVP) and coded the core APIs first.", t: "Focus on prioritization." },
      { q: "What is your approach to multitasking?", a: "Minimize context switching by using time-blocking for deep work sessions.", t: "Focus on productivity." }
    ]
  },
  {
    category: "Failure & Retrospectives",
    questions: [
      { q: "Tell me about a time you failed.", a: "Discuss a hackathon project where you over-engineered the stack and failed to submit a working demo, and how you learned to prioritize MVP since.", t: "Frame failure as a learning loop." },
      { q: "Have you ever written code that broke a system?", a: "Explain introducing an infinite loop in a college dev server, debugging via process listing, and fixing logic.", t: "Acknowledge responsibility and prevention." },
      { q: "What is your biggest academic mistake?", a: "Not starting practical programming projects until sophomore year, which you resolved by building multiple open-source apps.", t: "Show active resolution." },
      { q: "How do you run a project retrospective?", a: "Analyze what went well, what went wrong, and document action items for improvement.", t: "Standard engineering framework." },
      { q: "What did you learn from your lowest exam score?", a: "Identify gap in foundational concepts (e.g. networking theory) and rewrite study notes.", t: "Growth mindset." },
      { q: "Describe a group project where the final output was rejected.", a: "Acknowledge mismatch in requirement gathering and implement feedback-driven sprints since.", t: "Focus on customer loop." },
      { q: "What will you do if your code review results in major rewrites?", a: "Read the rationale, ask questions, extract reusable blocks, and refactor methodically.", t: "Refinement focus." },
      { q: "Have you ever failed to explain a technical concept during a mock?", a: "Practice using analogies and drawing diagrams to simplify communication.", t: "Self-improvement." },
      { q: "What is your approach to dealing with missing deliverables?", a: "Notify the coordinator immediately, explain the bottleneck, and provide a revised timeline.", t: "Early alert." },
      { q: "How do you handle negative feedback from placement interviewers?", a: "Document the technical gaps identified, study them, and solve related problems.", t: "Actionable reflection." }
    ]
  },
  {
    category: "Career Goals & Motivation",
    questions: [
      { q: "Why do you want to join our company?", a: "Mention their engineering challenges (e.g. scale, cloud architectures, AI models) and how your skills fit.", t: "Show company-specific research." },
      { q: "Why should we hire you?", a: "Combine your strong problem-solving skills (DSA), practical project experience (React/FastAPI), and rapid learning capacity.", t: "Align your strengths with the SDE role." },
      { q: "What is your ultimate career goal?", a: "To become a Technical Lead, architecting highly scalable, fault-tolerant software systems.", t: "Technical ambition." },
      { q: "What makes a job satisfying for you?", a: "Seeing your code deployed in production, solving real user problems, and writing clean, maintainable systems.", t: "Developer pride." },
      { q: "Would you describe yourself as a generalist or specialist?", a: "A generalist with strong deep-dives in backend architectures and databases.", t: "T-shaped developer model." },
      { q: "Why do you want to work in SDE?", a: "Building things that automate human effort and solving logical puzzles at scale.", t: "Genuine passion." },
      { q: "How do you define success in your career?", a: "Consistent skill improvement, delivering high-impact products, and writing code others enjoy reading.", t: "High standards." },
      { q: "What is the next technical topic you plan to master?", a: "Distributed system concepts like message queues (Kafka) and DB partitioning.", t: "Ambitious roadmap." },
      { q: "Are you willing to relocate?", a: "Yes, fully open to relocation to join active development hubs.", t: "Be clear and flexible." },
      { q: "What is your perspective on remote vs office work?", a: "Enjoy collaborative office environments for planning and deep focus blocks.", t: "Collaborative mindset." }
    ]
  },
  {
    category: "Culture Fit & Ethics",
    questions: [
      { q: "What does diversity mean to you in engineering?", a: "Collaborating with people of varied backgrounds, leading to richer product ideas and design approaches.", t: "Inclusive perspective." },
      { q: "How do you handle office politics?", a: "Focus entirely on technical excellence, respect team boundaries, and communicate transparently.", t: "Neutrality and professionalism." },
      { q: "What would you do if you noticed a teammate copying code without permission?", a: "Have a private discussion, highlight potential license breaches, and suggest standard documentation.", t: "Ethical alignment." },
      { q: "How do you balance speed vs quality in coding?", a: "Write modular code with basic test coverage; avoid over-engineering but never compromise on core security or correctness.", t: "Balanced engineer perspective." },
      { q: "What is your approach to work-life balance?", a: "Structure tasks during active working hours for maximum productivity and dedicate personal hours to rest and health.", t: "Prevents burnout." },
      { q: "How do you handle a task that violates best practices?", a: "Document the trade-offs, explain the security/performance risks to the lead, and suggest a fast refactoring path.", t: "Professional ethics." },
      { q: "What is your perspective on open-source code?", a: "Huge advocate. Open-source libraries accelerate engineering, and contributing back improves overall industry standards.", t: "Collaborative tech outlook." },
      { q: "How do you build trust with a new manager?", a: "Deliver tasks consistently, communicate blockers early, and ask for feedback regularly.", t: "Trust-building steps." },
      { q: "Describe a time you helped a teammate succeed.", a: "Spent 2 hours pair programming to help them isolate a memory leak in their server routing.", t: "Team-oriented." },
      { q: "What do you look for in a team lead?", a: "Clear guidance, shield the team from unnecessary meetings, and encourage technical growth.", t: "Goal-oriented expectations." }
    ]
  },
  {
    category: "Scenario-based STAR Challenges",
    questions: [
      { q: "Tell me about a time you solved a bug that had major impact.", a: "Isolated a slow query by adding database indexes, reducing page load from 5s to 200ms.", t: "Focus on metrics." },
      { q: "Describe a project where you had to use resources constraints.", a: "Deployed a react web app on a free-tier hosting server, optimizing bundle size to fit constraints.", t: "Resourcefulness." },
      { q: "Tell me about a time you worked on a team with diverse tech backgrounds.", a: "Coordinated with mobile, backend, and UI developers to align on API specs early via Swagger docs.", t: "Interface alignment." },
      { q: "Describe a time you went above and beyond.", a: "Created detailed deployment script guides so college peers could set up local dev servers in 5 minutes.", t: "Value addition." },
      { q: "Tell me about a time you had to deal with a system crash.", a: "A node process crashed during demo due to unhandled promise rejection. Patched with try-catch and rebooted.", t: "Graceful recovery." },
      { q: "Describe a project that failed to meet expectations.", a: "A weather web app that had poor UI design; refactored CSS layout based on peer reviews to fix usability.", t: "Continuous iteration." },
      { q: "Tell me about a time you had to present your work to a crowd.", a: "Presented college project to review board, using system flowcharts and live API request demos.", t: "Structured presentation." },
      { q: "Describe a time you had to compromise on code quality.", a: "Hardcoded some styling variables to hit a college project submission deadline; refactored it to Tailwind design system the next day.", t: "Technical debt management." },
      { q: "Tell me about a time you identified a system improvement opportunity.", a: "Noticed redundant API requests in frontend; implemented state caching to reduce redundant network calls by 40%.", t: "Analytical thinking." },
      { q: "Describe a time you had to coordinate a group project presentation.", a: "Assigned slides based on module ownership and organized a rehearsal session to ensure a smooth presentation flow.", t: "Leadership and coordination." }
    ]
  }
];

const MISTAKES_MAP = {
  "Tell me about yourself & Background": "Sounding unprepared, detailing personal family details instead of work, repeating resume verbatim.",
  "Strengths & Talent": "Sounding arrogant, choosing strengths that aren't relevant to software engineering, not having a story to back it up.",
  "Weaknesses & Areas of Growth": "Claiming to have no weaknesses, giving a fake weakness ('I work too hard'), not explaining how you are fixing it.",
  "Leadership & Initiative": "Taking all credit instead of celebrating the team, not describing the outcome, lacking concrete metrics.",
  "Conflict Resolution": "Blaming coworkers, claiming you never have conflict, resolving it through escalation without trying first.",
  "Working Under Pressure & Adaptability": "Admitting to panicking, not explaining how you prioritized tasks, ignoring standard communications.",
  "Failure & Retrospectives": "Refusing to admit any failure, shifting blame to professors or partners, not highlighting the lesson learned.",
  "Career Goals & Motivation": "Suggesting you plan to leave in 6 months, not linking goals to technical development, lack of target direction.",
  "Culture Fit & Ethics": "Sounding indifferent to company culture, refusing to compromise on minor details, not understanding professional ethics.",
  "Scenario-based STAR Challenges": "Skipping the Situation or Task context, lack of quantifiable Action, ignoring the final Result or lessons."
};

const DIFFICULTY_MAP = ["Easy", "Medium", "Hard"];
const TIME_MAP = ["2 mins", "3 mins", "4 mins"];

// Flattens to over 100 HR Questions in list
export const HR_QUESTIONS = [];
HR_TOPICS.forEach(topic => {
  topic.questions.forEach((q, idx) => {
    HR_QUESTIONS.push({
      id: HR_QUESTIONS.length + 1,
      category: topic.category,
      question: q.q,
      answer: q.a,
      tip: q.t,
      difficulty: DIFFICULTY_MAP[(idx + HR_QUESTIONS.length) % 3],
      expectedTime: TIME_MAP[(idx + HR_QUESTIONS.length) % 3],
      commonMistakes: MISTAKES_MAP[topic.category] || "Failing to align response with standard job expectations."
    });
  });
});

// 2. CATEGORIZED TECHNICAL QUESTIONS & ANSWERS
export const TECHNICAL_QUESTIONS = {
  Java: [
    { q: "What is the difference between equals() and == in Java?", a: "== compares references, equals() compares object values.", explanation: "The == operator performs referential comparison to verify if both identifiers point to the same address location on heap memory. The equals() method is defined in Object class and is intended to be overridden to compare fields values for logical equivalence.", difficulty: "Easy", category: "Core Java", companyTags: ["TCS", "Infosys", "Wipro", "Cognizant"] },
    { q: "Explain the Java Garbage Collection mechanism.", a: "Automatically reclaims heap memory by clearing unreferenced objects.", explanation: "The JVM runs background daemon threads that monitor heap memory. It uses generational garbage collection (Young, Old, Permanent generations) and marks unreachable objects before sweeping them using algorithms like G1 or CMS.", difficulty: "Medium", category: "JVM Internals", companyTags: ["Amazon", "Microsoft", "Oracle"] }
  ],
  Python: [
    { q: "Explain Python list comprehensions and generators.", a: "List comprehensions create full objects instantly; generators yield values lazily.", explanation: "List comprehensions compute all values at once and load them into memory, which is faster but memory intensive. Generators return a generator iterator object that yields values on demand via the yield keyword, offering O(1) memory complexity.", difficulty: "Easy", category: "Core Python", companyTags: ["Google", "Paytm", "Accenture"] },
    { q: "What is the GIL (Global Interpreter Lock) in CPython?", a: "A mutex that prevents concurrent execution of Python bytecodes in multiple threads.", explanation: "CPython memory management is not thread-safe. The GIL ensures only one thread executes bytecode at any given moment, limiting multi-threaded Python programs to a single CPU core. CPU-bound concurrency must instead rely on multiprocessing.", difficulty: "Hard", category: "Concurrency", companyTags: ["Zomato", "Netflix", "Uber"] }
  ],
  C: [
    { q: "What is the difference between malloc() and calloc()?", a: "malloc allocates uninitialized block; calloc allocates zero-initialized blocks.", explanation: "malloc(size_t size) allocates a single contiguous block of memory without resetting its bits, leaving garbage values. calloc(size_t num, size_t size) allocates memory for an array and initializes all bits to zero.", difficulty: "Easy", category: "Memory Management", companyTags: ["TCS", "Intel", "Qualcomm"] }
  ],
  Cplusplus: [
    { q: "What is the difference between virtual functions and pure virtual functions?", a: "Virtual functions have implementations; pure virtual functions do not and make classes abstract.", explanation: "A virtual function is declared with virtual keyword and provides a default implementation that derived classes can override. A pure virtual function is assigned 0 (e.g., virtual void show() = 0;), containing no body and forcing child classes to implement it.", difficulty: "Medium", category: "Polymorphism", companyTags: ["Microsoft", "Nvidia", "Adobe"] }
  ],
  JavaScript: [
    { q: "What is a Closure in JavaScript?", a: "A function that remembers its lexical outer scope variables even when executed outside.", explanation: "Closures are created every time a function is defined inside another function. The inner function retains a reference to variables in the outer function's scope (lexical environment) even after the outer function finishes execution.", difficulty: "Medium", category: "Core JS", companyTags: ["Flipkart", "PayPal", "Walmart"] }
  ],
  React: [
    { q: "Explain React Reconciliation and Virtual DOM.", a: "React syncs a virtual representation of the UI with the real DOM via a diffing process.", explanation: "React creates a Virtual DOM tree of elements. When props/state change, a new Virtual DOM tree is constructed. React then diffs the new tree against the previous tree using a heuristic O(N) reconciliation algorithm to patch only changed elements.", difficulty: "Medium", category: "Frontend Arch", companyTags: ["Meta", "Uber", "Razorpay"] }
  ],
  Node: [
    { q: "What is the Node.js Event Loop?", a: "A single-threaded loop facilitating asynchronous non-blocking I/O.", explanation: "The Event loop is the heart of Node.js concurrency. It delegates system-level I/O tasks to the libuv thread pool or kernel. When operations finish, callbacks are pushed to phase queues (timers, poll, check) and executed sequentially.", difficulty: "Hard", category: "Backend Concurrency", companyTags: ["Paytm", "LinkedIn", "PayPal"] }
  ],
  DBMS: [
    { q: "Explain ACID properties in Database Transactions.", a: "Atomicity, Consistency, Isolation, and Durability.", explanation: "1. Atomicity: Whole transaction succeeds or aborts. 2. Consistency: DB schema invariants are maintained. 3. Isolation: Concurrent queries do not affect each other's execution state. 4. Durability: Comitted data survives hardware failures.", difficulty: "Easy", category: "Transactions", companyTags: ["Oracle", "HDFC", "Goldman Sachs"] }
  ],
  OperatingSystem: [
    { q: "What is a deadlock and what are the four Coffman conditions?", a: "A state where threads wait on resource cycles. Conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.", explanation: "A deadlock occurs when a set of processes are blocked because each holds a resource and waits for another resource held by someone else. The 4 conditions must hold simultaneously for deadlocks to occur.", difficulty: "Medium", category: "Process Control", companyTags: ["Intel", "Microsoft", "Apple"] }
  ],
  ComputerNetworks: [
    { q: "Explain the TCP 3-way handshake process.", a: "SYN, SYN-ACK, and ACK messages establish a connection.", explanation: "1. Client sends SYN (containing initial sequence number). 2. Server answers with SYN-ACK (acknowledging client's seq and sending its own). 3. Client responds with ACK, finalizing connection stability.", difficulty: "Easy", category: "Protocols", companyTags: ["Cisco", "Amazon", "Google"] }
  ],
  OOPS: [
    { q: "Explain the four pillars of Object Oriented Programming.", a: "Encapsulation, Abstraction, Inheritance, and Polymorphism.", explanation: "1. Encapsulation: Bundling data and methods into objects. 2. Abstraction: Hiding implementation details. 3. Inheritance: Reusing class attributes. 4. Polymorphism: Overloading/overriding runtime methods.", difficulty: "Easy", category: "Design Principles", companyTags: ["Infosys", "Wipro", "TCS"] }
  ],
  SQL: [
    { q: "What is the difference between WHERE and HAVING clauses?", a: "WHERE filters rows before group aggregation; HAVING filters groups after aggregation.", explanation: "WHERE filters individual rows before GROUP BY aggregation is processed. HAVING filters aggregated rows resulting from GROUP BY, and can evaluate aggregations (e.g. HAVING COUNT(id) > 5).", difficulty: "Easy", category: "Queries", companyTags: ["TCS", "Accenture", "Infosys"] }
  ],
  Cloud: [
    { q: "What is the difference between Horizontal and Vertical scaling?", a: "Vertical increases machine capacity; Horizontal adds more machine nodes.", explanation: "Vertical scaling (scaling up) means adding more power (CPU, RAM) to your existing server. Horizontal scaling (scaling out) means adding more servers to your pool and distributing traffic via a load balancer.", difficulty: "Easy", category: "Infrastructure", companyTags: ["Amazon", "Microsoft", "Google"] }
  ],
  Git: [
    { q: "What is the difference between git merge and git rebase?", a: "Merge creates a new commit; rebase rewrites history to form a flat line.", explanation: "git merge merges changes from the target branch into the current branch by creating a merge commit, leaving a branch tree. git rebase reapplies commits on top of another base, creating a clean linear history.", difficulty: "Medium", category: "Version Control", companyTags: ["Atlassian", "GitHub", "GitLab"] }
  ],
  RESTAPI: [
    { q: "What are the common HTTP status code categories?", a: "1xx info, 2xx success, 3xx redirect, 4xx client error, 5xx server error.", explanation: "Standard ranges: 1xx for informational notifications, 2xx for successful processing (e.g. 200 OK), 3xx for redirections, 4xx for client-side issues (e.g. 404 Not Found), and 5xx for system-side bugs (e.g. 500 Internal Server Error).", difficulty: "Easy", category: "API Design", companyTags: ["Zomato", "Swiggy", "Google"] }
  ],
  DSA: [
    { q: "How do you detect a cycle in a Linked List?", a: "Use Floyd's Cycle-Finding Algorithm (Slow and Fast pointer).", explanation: "Use two pointers, a slow pointer moving one node at a time and a fast pointer moving two nodes. If there is a cycle in the list, the fast pointer will eventually catch up and meet the slow pointer. Otherwise, it hits NULL.", difficulty: "Medium", category: "Algorithms", companyTags: ["Google", "Amazon", "Microsoft"] },
    { q: "What is the time complexity of searching in a Binary Search Tree (BST)?", a: "O(H) where H is the height of the tree. Best case is O(log N), worst case is O(N).", explanation: "In a balanced BST, search space is halved at each step, yielding O(log N). In a skewed BST, search degrades to O(N) traversal.", difficulty: "Easy", category: "Data Structures", companyTags: ["TCS", "Cognizant", "Wipro"] }
  ]
};
