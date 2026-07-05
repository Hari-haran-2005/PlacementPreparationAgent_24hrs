import random
from typing import List, Dict, Any

class AIService:
    @staticmethod
    def analyze_resume_ats(file_name: str, text_content: str = "") -> Dict[str, Any]:
        """
        Simulate ATS Analysis using keywords.
        Extracts skills from text (simulated) and provides feedback suggestions.
        """
        # Determine standard keywords
        tech_keywords = ["React", "JavaScript", "Python", "SQL", "Tailwind", "Git", "Node.js", "FastAPI"]
        missing_keywords = ["Docker", "Kubernetes", "AWS", "CI/CD", "System Design", "Unit Testing"]
        
        # Simple simulated extraction based on filename or name lengths
        score = random.randint(70, 92)
        
        return {
            "score": score,
            "checklist": [
                {"id": "contact", "label": "Contact Details & Socials (LinkedIn/GitHub)", "found": True, "scoreContribution": 10},
                {"id": "skills", "label": "Structured Technical Skills Section", "found": True, "scoreContribution": 20},
                {"id": "education", "label": "Education (Degree, GPA, Batch Year)", "found": True, "scoreContribution": 15},
                {"id": "experience", "label": "Work Experience or Internships", "found": score > 75, "scoreContribution": 20},
                {"id": "projects", "label": "Technical Projects with Source Code links", "found": score > 85, "scoreContribution": 25},
                {"id": "formatting", "label": "Consistent Layout, Font & File Type", "found": True, "scoreContribution": 10}
            ],
            "keywords": {
                "found": tech_keywords[:random.randint(4, len(tech_keywords))],
                "missing": missing_keywords[:random.randint(2, len(missing_keywords))]
            },
            "recommendations": [
                "Quantify your project achievements using metrics (e.g., 'improved query performance by 30%').",
                "Integrate continuous integration keywords (CI/CD, GitHub Actions) to elevate ATS match percentage.",
                "Ensure your graduation month and year are clearly visible under the education block."
            ],
            "ats_breakdown": {
                "formatting": random.randint(80, 95),
                "keywords": score,
                "readability": random.randint(85, 95),
                "length": random.randint(80, 90)
            }
        }

    @staticmethod
    def evaluate_interview_answer(question: str, user_answer: str) -> Dict[str, Any]:
        """
        Simulate AI NLP Evaluation of verbal/written responses.
        Calculates grammar, clarity, vocabulary, relevance.
        """
        words = len(user_answer.strip().split())
        
        if words < 10:
            score = random.randint(40, 55)
            feedback = "Your answer is extremely brief. Try expanding it using the STAR (Situation, Task, Action, Result) method."
            suggestions = "Elaborate on the challenges faced and detail the technical solution you chose."
        elif words < 35:
            score = random.randint(65, 78)
            feedback = "Good start, but lacks depth in either action items or concrete project outcomes."
            suggestions = "Quantify your achievements and mention specific tools/libraries you used."
        else:
            score = random.randint(80, 96)
            feedback = "Excellent response! You structured the answer well, highlighting both technical rationale and metrics."
            suggestions = "Maintain this speaking pace. Try highlighting any unit testing or monitoring libraries if applicable."

        return {
            "score": score,
            "feedback": feedback,
            "suggestions": suggestions,
            "metrics": {
                "relevance": score,
                "grammar": random.randint(80, 98),
                "clarity": random.randint(82, 98),
                "vocabulary": random.randint(78, 95)
            }
        }

    @staticmethod
    def generate_study_roadmap(target_role: str, dream_company: str) -> List[Dict[str, Any]]:
        """
        Generates a custom 8-week structured roadmap schedule.
        """
        topics = [
            {"week": 1, "focus": "Data Structures & Array Basics", "tasks": [f"Solve 10 Easy Array problems on LeetCode", "Study Time & Space Complexity", "Revise Search & Sort Algorithms"]},
            {"week": 2, "focus": "Advanced DSA (Trees & Graphs)", "tasks": ["Study Binary Trees traversals", "Solve Breadth-First and Depth-First Search patterns", f"Review past questions from {dream_company}"]},
            {"week": 3, "focus": "System Design & Databases", "tasks": ["Study relational vs non-relational query design", "Revise Horizontal vs Vertical scaling", "Implement Caching using Redis"]},
            {"week": 4, "focus": "Object-Oriented Programming & Coding Standards", "tasks": ["Study SOLID Design Principles", "Solve 5 Medium questions using Stacks/Queues", "Mock coding assessment"]},
            {"week": 5, "focus": f"{target_role} Core Architecture", "tasks": ["Study Event loops and asynchronous concurrency", "Design a sample REST API with FastAPI/Express", "Integrate authentication middleware"]},
            {"week": 6, "focus": "Communication & Behavioral Prep", "tasks": ["Practice 5 mock HR questions using STAR technique", "Create detailed project explanation notes", "Grammar & pacing exercises"]},
            {"week": 7, "focus": "Resume Finalization & ATS Check", "tasks": ["Upload resume to parser, fix critical keyword gaps", "Format project bullets with metrics", "Configure public LinkedIn/GitHub links"]},
            {"week": 8, "focus": f"{dream_company} Specific Revision", "tasks": [f"Solve top {dream_company} interview problems", "Conduct 3 Full AI Mock Interviews", "Complete final quantitative assessment"]}
        ]
        return topics
