import random
import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Dict, Any

from database import get_db
from models.models import User, InterviewSession, ActivityLog, Progress
from schemas.interview import (
    InterviewRole, InterviewStartRequest, InterviewStartResponse,
    InterviewSubmitAnswerRequest, InterviewSubmitAnswerResponse
)
from services.auth_service import get_current_user
from services.ai_service import AIService

router = APIRouter(prefix="/interview", tags=["Interview"])

MOCK_ROLES = [
    { "id": "technical-interview", "name": "Technical Interview", "desc": "DSA, OOPS, DBMS, Computer Networks, and System Design." },
    { "id": "hr-interview", "name": "HR Interview", "desc": "Strengths, weaknesses, career goals, culture fit, and conflict resolution." },
    { "id": "managerial-interview", "name": "Managerial Interview", "desc": "Sprint planning, team alignment, critical decisions, and task delivery." },
    { "id": "behavioral-interview", "name": "Behavioral Interview", "desc": "STAR methodology scenarios, empathy, leadership, and crisis management." },
    { "id": "group-discussion", "name": "Group Discussion Mode", "desc": "Speaking pace, articulation, structural point presentation, and active listening." },
    { "id": "communication-practice", "name": "Communication Practice", "desc": "Grammar accuracy, fluency, phrasing, and vocabulary optimization." },
    { "id": "voice-interview", "name": "Mock Voice Interview", "desc": "Filler words reduction, confidence, vocal range, and speaking energy." },
    { "id": "company-interview", "name": "Company Specific Interview", "desc": "Target patterns and standard screening loops for Google, Microsoft, and Amazon." }
]

MOCK_QUESTIONS = {
    "technical-interview": [
        { "id": 1, "text": "Explain the difference between a process and a thread. When would you use which?" },
        { "id": 2, "text": "Describe the virtual DOM in React and how it optimizes page renders." },
        { "id": 3, "text": "What is database indexing and how does it speed up queries? Are there any downsides?" }
    ],
    "hr-interview": [
        { "id": 4, "text": "Tell me about yourself. What are your core strengths and weaknesses?" },
        { "id": 5, "text": "Why do you want to join our company, and what unique value do you bring to this role?" },
        { "id": 6, "text": "Where do you see yourself in 5 years, and what technical goals are you currently pursuing?" }
    ],
    "managerial-interview": [
        { "id": 7, "text": "How do you coordinate task allocations in your project sprints? What is your approach when a teammate falls behind?" },
        { "id": 8, "text": "Describe a scenario where you had to compromise on code quality to hit a critical release deadline. How did you manage it?" },
        { "id": 9, "text": "How do you handle feature request conflicts between the product designers and engineering team?" }
    ],
    "behavioral-interview": [
        { "id": 10, "text": "Tell me about a time you faced a significant conflict in a group project. How did you resolve it?" },
        { "id": 11, "text": "Describe your biggest project failure. What actions did you take, and what did you learn?" },
        { "id": 12, "text": "Give an example of when you took the initiative to improve a process or system without being asked." }
    ],
    "group-discussion": [
        { "id": 13, "text": "Argue for or against: 'Should AI tools like Copilot replace junior developers in core coding tasks?'" },
        { "id": 14, "text": "Explain your viewpoint on 'Remote vs. Hybrid vs. On-site work cultures for new engineering graduates'." }
    ],
    "communication-practice": [
        { "id": 15, "text": "Briefly summarize your graduation project as if explaining it to a non-technical family member." },
        { "id": 16, "text": "Explain the concept of 'Cloud Computing' to a 10-year-old child." }
    ],
    "voice-interview": [
        { "id": 17, "text": "Give an elevator pitch of yourself in 60 seconds. Focus on speaking with high energy and confidence." },
        { "id": 18, "text": "Describe how you stay calm, structured, and clear when explaining a complex technical bug under pressure." }
    ],
    "company-interview": [
        { "id": 19, "text": "How would you design a rate limiter for an API at Google-scale? What algorithms would you choose?" },
        { "id": 20, "text": "Amazon SDE: Explain how you would implement a highly scalable e-commerce cart service that handles transactional consistency." }
    ]
}

@router.get("/roles", response_model=List[InterviewRole])
def get_roles():
    return MOCK_ROLES

@router.post("/start", response_model=InterviewStartResponse)
def start_session(payload: InterviewStartRequest):
    role = next((r for r in MOCK_ROLES if r["id"] == payload.role_id), None)
    if not role:
        raise HTTPException(status_code=404, detail="Role not found")
        
    session_id = f"int-{uuid.uuid4().hex[:8]}"
    questions = MOCK_QUESTIONS.get(payload.role_id, MOCK_QUESTIONS["technical-interview"])
    
    return {
        "sessionId": session_id,
        "questions": questions,
        "roleName": role["name"]
    }

@router.post("/submit-answer", response_model=InterviewSubmitAnswerResponse)
def submit_answer(
    payload: InterviewSubmitAnswerRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Find active session or mock question title
    # We find a question matching the ID to pass to evaluating function
    all_qs = []
    for qs in MOCK_QUESTIONS.values():
        all_qs.extend(qs)
    q = next((q for q in all_qs if q["id"] == payload.question_id), None)
    q_text = q["text"] if q else "General Technical/Behavioral Question"
    
    evaluation = AIService.evaluate_interview_answer(q_text, payload.answer)
    
    # Save the session to DB
    session = InterviewSession(
        user_id=current_user.id,
        role=current_user.target_role or "Software Engineer",
        interview_type="AI Simulator",
        questions=[{"id": payload.question_id, "text": q_text, "user_answer": payload.answer}],
        feedbacks=evaluation,
        overall_score=evaluation["score"],
        duration=random.randint(60, 200)
    )
    db.add(session)
    
    # Update progress scores
    progress = db.query(Progress).filter(Progress.user_id == current_user.id).first()
    if not progress:
        progress = Progress(
            user_id=current_user.id,
            interview_score=evaluation["score"],
            communication_score=evaluation["metrics"]["clarity"]
        )
        db.add(progress)
    else:
        progress.interview_score = evaluation["score"]
        progress.communication_score = evaluation["metrics"]["clarity"]
        progress.xp += 30
        if progress.xp >= progress.level * 200:
            progress.level += 1
        progress.overall_score = int((progress.resume_score + progress.coding_score + progress.aptitude_score + progress.interview_score + progress.communication_score) / 5)
        
    # Activity log
    log = ActivityLog(
        user_id=current_user.id,
        activity_type="interview",
        title=f"Mock Interview Response: Q{payload.question_id}",
        status="Completed",
        score=f"{evaluation['score']}%"
    )
    db.add(log)
    
    db.commit()
    
    return evaluation

@router.get("/history")
def get_history(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    sessions = db.query(InterviewSession).filter(InterviewSession.user_id == current_user.id).all()
    # Map back to matching model format
    result = []
    for s in sessions:
        feedback_data = s.feedbacks if isinstance(s.feedbacks, dict) else {}
        result.append({
            "role": s.role,
            "company": "AI Feedback",
            "date": s.created_at.strftime("%b %d, %Y"),
            "score": s.overall_score,
            "duration": f"{s.duration // 60}m {s.duration % 60}s"
        })
    return result
