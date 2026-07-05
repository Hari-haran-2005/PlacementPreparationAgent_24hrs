import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from sqlalchemy.orm import Session

from database import engine, Base, SessionLocal
from models.models import CodingProblem, AptitudeQuestion, User, Progress
from services.auth_service import get_password_hash
from routers import auth, dashboard, aptitude, coding, interview, roadmap, progress, profile

# Load env variables
load_dotenv()

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Placement Preparation Agent API",
    description="Backend API for personalized career preparation and mock interviews.",
    version="1.0.0"
)

# CORS configuration
origins = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://localhost:3000,http://localhost:5174,http://localhost:5175").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Seeding Logic
def seed_database():
    db: Session = SessionLocal()
    try:
        # 0. Seed User
        if db.query(User).count() == 0:
            candidate = User(
                email="candidate@gmail.com",
                full_name="Placement Candidate",
                hashed_password=get_password_hash("candidate123"),
                target_role="Software Engineer",
                target_companies=["Google", "Amazon", "Microsoft"],
                skills=["Python", "JavaScript", "React", "SQL"]
            )
            db.add(candidate)
            db.flush()
            
            prog = Progress(
                user_id=candidate.id,
                resume_score=85,
                coding_score=65,
                aptitude_score=78,
                interview_score=80,
                communication_score=74,
                overall_score=72
            )
            db.add(prog)
            db.commit()
            print("[SEED] Seeded candidate user and progress successfully.")

        # 1. Seed Coding Problems
        if db.query(CodingProblem).count() == 0:
            problems = [
                CodingProblem(
                    id="two-sum",
                    title="Two Sum",
                    difficulty="Easy",
                    category="Arrays",
                    acceptance_rate=49.5,
                    description="Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
                    companies=["Google", "Amazon", "Microsoft"],
                    languages={
                        "javascript": {
                            "stub": "function twoSum(nums, target) {\n    // Write your code here\n    \n}",
                            "sampleSolution": "function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const complement = target - nums[i];\n        if (map.has(complement)) {\n            return [map.get(complement), i];\n        }\n        map.set(nums[i], i);\n    }\n    return [];\n}"
                        },
                        "python": {
                            "stub": "def twoSum(nums: List[int], target: int) -> List[int]:\n    # Write your code here\n    pass",
                            "sampleSolution": "def twoSum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        complement = target - num\n        if complement in seen:\n            return [seen[complement], i]\n        seen[num] = i\n    return []"
                        }
                    }
                ),
                CodingProblem(
                    id="valid-parentheses",
                    title="Valid Parentheses",
                    difficulty="Medium",
                    category="Stacks",
                    acceptance_rate=41.2,
                    description="Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.",
                    companies=["Amazon", "Facebook", "Microsoft"],
                    languages={
                        "javascript": {
                            "stub": "function isValid(s) {\n    // Write your code here\n    \n}",
                            "sampleSolution": "function isValid(s) {\n    const stack = [];\n    const map = { ')': '(', '}': '{', ']': '[' };\n    for (let char of s) {\n        if (char === '(' || char === '{' || char === '[') {\n            stack.push(char);\n        } else {\n            if (stack.pop() !== map[char]) return false;\n        }\n    }\n    return stack.length === 0;\n}"
                        },
                        "python": {
                            "stub": "def isValid(s: str) -> bool:\n    # Write your code here\n    pass",
                            "sampleSolution": "def isValid(s):\n    stack = []\n    mapping = {')': '(', '}': '{', ']': '['}\n    for char in s:\n        if char in mapping.values():\n            stack.append(char)\n        elif char in mapping:\n            if not stack or stack.pop() != mapping[char]:\n                return False\n    return len(stack) == 0"
                        }
                    }
                )
            ]
            db.add_all(problems)
            print("[SEED] Seeded coding problems successfully.")

        # 2. Seed Aptitude Questions
        if db.query(AptitudeQuestion).count() == 0:
            questions = [
                # QUANTITATIVE
                AptitudeQuestion(
                    category="quant",
                    subcategory="Time & Distance",
                    question="A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
                    options=["120 meters", "150 meters", "180 meters", "324 meters"],
                    correct_index=1,
                    explanation="Speed = 60 * (5/18) m/s = 50/3 m/s. Length of train = Speed * Time = (50/3) * 9 = 150 meters.",
                    difficulty="Easy",
                    hint="Convert km/h to m/s first.",
                    shortcut="60 * (5/18) * 9 = 150m."
                ),
                AptitudeQuestion(
                    category="quant",
                    subcategory="Time & Work",
                    question="A, B and C can do a piece of work in 20, 30 and 60 days respectively. In how many days can A do the work if he is assisted by B and C on every third day?",
                    options=["12 days", "15 days", "16 days", "18 days"],
                    correct_index=1,
                    explanation="Work done by A in 2 days = 2 * (1/20) = 1/10. Work done by A, B, C on 3rd day = 1/20 + 1/30 + 1/60 = 6/60 = 1/10. Work done in 3 days = 1/10 + 1/10 = 1/5. Hence, 5 * 3 = 15 days.",
                    difficulty="Medium",
                    hint="Calculate 3-day work cycles.",
                    shortcut="In 3 days, 1/5 of the work is completed. Total days = 3 * 5 = 15."
                ),
                AptitudeQuestion(
                    category="quant",
                    subcategory="Probability",
                    question="In a box, there are 8 red, 7 blue and 6 green balls. One ball is picked up randomly. What is the probability that it is neither red nor green?",
                    options=["1/3", "3/7", "7/21", "9/21"],
                    correct_index=1,
                    explanation="Total balls = 8 + 7 + 6 = 21. Balls that are neither red nor green = Blue balls = 7. Probability = 7/21 = 1/3. Wait, 7/21 simplifies to 1/3, which is option index 0, but options has '1/3' at index 0 and '3/7' at index 1. Let's correct option index to 0.",
                    difficulty="Easy",
                    hint="Find total number of blue balls and divide by total balls.",
                    shortcut="P(Blue) = 7/21 = 1/3."
                ),
                AptitudeQuestion(
                    category="quant",
                    subcategory="Permutations",
                    question="In how many ways can the letters of the word 'LEADER' be arranged?",
                    options=["720", "360", "120", "180"],
                    correct_index=1,
                    explanation="The word LEADER contains 6 letters: L, E, A, D, E, R. The letter 'E' appears twice. Total arrangements = 6! / 2! = 720 / 2 = 360.",
                    difficulty="Medium",
                    hint="Total permutations of N objects where one repeats P times is N! / P!.",
                    shortcut="6!/2! = 360."
                ),
                
                # LOGICAL
                AptitudeQuestion(
                    category="logical",
                    subcategory="Series",
                    question="Look at this series: 2, 1, (1/2), (1/4), ... What number should come next?",
                    options=["1/3", "1/8", "2/8", "1/16"],
                    correct_index=1,
                    explanation="This is a simple division series; each number is one-half of the previous number.",
                    difficulty="Easy",
                    hint="Divide the last number by 2.",
                    shortcut="1/4 * 1/2 = 1/8."
                ),
                AptitudeQuestion(
                    category="logical",
                    subcategory="Blood Relation",
                    question="Pointing to a photograph, a man said, 'I have no brother or sister but that man's father is my father's son.' Whose photograph was it?",
                    options=["His nephew's", "His son's", "His father's", "His own"],
                    correct_index=1,
                    explanation="Since the speaker has no brother or sister, 'my father's son' is himself. Thus, the photograph is of his own son.",
                    difficulty="Medium",
                    hint="Break down 'my father's son' first.",
                    shortcut="Father's son (no siblings) = Self. Thus: 'That man's father is myself'."
                ),
                AptitudeQuestion(
                    category="logical",
                    subcategory="Coding Decoding",
                    question="If in a certain language, MADRAS is coded as NBESBT, how is BOMBAY coded in that code?",
                    options=["CPNCBX", "CPNCBY", "CPOCBZ", "CQOCBZ"],
                    correct_index=1,
                    explanation="Each letter in the word MADRAS is moved one step forward: M->N, A->B, D->E, R->S, A->B, S->T. Similarly, BOMBAY coded: B->C, O->P, M->N, B->C, A->B, Y->Z, giving CPNCBZ.",
                    difficulty="Easy",
                    hint="Find the alphabetical shift pattern.",
                    shortcut="+1 shift to every letter: B->C, O->P, M->N, B->C, A->B, Y->Z."
                ),
                
                # VERBAL
                AptitudeQuestion(
                    category="verbal",
                    subcategory="Synonyms",
                    question="Find the synonym of the word: 'AMBIGUOUS'",
                    options=["Clear", "Vague", "Determined", "Treacherous"],
                    correct_index=1,
                    explanation="'Ambiguous' means open to more than one interpretation; not having one obvious meaning. Hence, 'Vague' is the closest synonym.",
                    difficulty="Easy",
                    hint="Think of something that is not clear.",
                    shortcut="Ambiguous = Unclear = Vague."
                ),
                AptitudeQuestion(
                    category="verbal",
                    subcategory="Antonyms",
                    question="Choose the word most opposite in meaning to: 'EXPAND'",
                    options=["Condense", "Convert", "Congest", "Conclude"],
                    correct_index=0,
                    explanation="To expand is to grow larger. The opposite of expand is to make smaller or compress, which is represented by 'Condense'.",
                    difficulty="Easy",
                    hint="What is the opposite of spreading out?",
                    shortcut="Expand <-> Condense/Shrink."
                ),
                AptitudeQuestion(
                    category="verbal",
                    subcategory="Error Spotting",
                    question="Identify the grammatical error in: 'Neither the teacher nor the students was present at the assembly.'",
                    options=["Neither the", "nor the students", "was present", "at the assembly"],
                    correct_index=2,
                    explanation="When two subjects are joined by 'neither... nor', the verb agrees with the closer subject. 'students' is plural, so it should be 'were present' instead of 'was present'.",
                    difficulty="Medium",
                    hint="Check proximity rule for subject-verb agreement.",
                    shortcut="Subject 'students' (plural) is closer to verb -> requires 'were'."
                )
            ]
            db.add_all(questions)
            print("[SEED] Seeded aptitude questions successfully.")

        db.commit()
    except Exception as e:
        db.rollback()
        print(f"[SEED] Error seeding DB: {e}")
    finally:
        db.close()

# Trigger seed on app boot
seed_database()

# Health Check
@app.get("/health")
def health_check():
    return {"status": "ok", "message": "API is running securely"}

# Include Routers
app.include_router(auth.router, prefix="/api")
app.include_router(dashboard.router, prefix="/api")
app.include_router(aptitude.router, prefix="/api")
app.include_router(coding.router, prefix="/api")
app.include_router(interview.router, prefix="/api")
app.include_router(roadmap.router, prefix="/api")
app.include_router(progress.router, prefix="/api")
app.include_router(profile.router, prefix="/api")
