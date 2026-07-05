from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models.models import User, AptitudeQuestion, AptitudeScore, ActivityLog, Progress
from schemas.aptitude import QuestionSchema, QuizSubmitRequest, QuizSubmitResponse, CategoryResponse
from services.auth_service import get_current_user

router = APIRouter(prefix="/aptitude", tags=["Aptitude"])

@router.get("/categories", response_model=List[CategoryResponse])
def get_categories():
    return [
        { "id": "quant", "name": "Quantitative Aptitude", "icon": "Calculator", "desc": "Test your mathematical skills including numbers, algebra, and geometry." },
        { "id": "logical", "name": "Logical Reasoning", "icon": "BrainCircuit", "desc": "Evaluate your problem-solving, sequence analysis, and deductive skills." },
        { "id": "verbal", "name": "Verbal Ability", "icon": "Languages", "desc": "Improve your vocabulary, grammar structure, and comprehension skills." }
    ]

@router.get("/questions/{category}", response_model=List[QuestionSchema])
def get_questions(category: str, db: Session = Depends(get_db)):
    questions = db.query(AptitudeQuestion).filter(AptitudeQuestion.category == category).all()
    # Fallback to general category search or return all if database seeding hasn't run
    if not questions:
        # Fallback to prevent crash
        return []
    return questions

@router.post("/submit", response_model=QuizSubmitResponse)
def submit_quiz(
    payload: QuizSubmitRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    questions = db.query(AptitudeQuestion).filter(AptitudeQuestion.category == payload.category).all()
    if not questions:
        raise HTTPException(status_code=404, detail="No questions found for this category")
    
    correct = 0
    total = len(questions)
    
    for idx, q in enumerate(questions):
        user_ans = payload.answers.get(idx) or payload.answers.get(str(idx))
        if user_ans == q.correct_index:
            correct += 1
            
    percentage = int((correct / total) * 100) if total > 0 else 0
    
    # Save the score
    new_score = AptitudeScore(
        user_id=current_user.id,
        category=payload.category,
        score=correct,
        total=total,
        percentage=percentage
    )
    db.add(new_score)
    
    # Update progress record
    progress = db.query(Progress).filter(Progress.user_id == current_user.id).first()
    if not progress:
        progress = Progress(user_id=current_user.id, aptitude_score=percentage)
        db.add(progress)
    else:
        progress.aptitude_score = percentage
        progress.overall_score = int((progress.resume_score + progress.coding_score + progress.aptitude_score + progress.interview_score + progress.communication_score) / 5)
        progress.xp += 25
        # level up logic
        if progress.xp >= progress.level * 200:
            progress.level += 1
    
    # Log activity
    log = ActivityLog(
        user_id=current_user.id,
        activity_type="aptitude",
        title=f"Completed {payload.category.capitalize()} Reasoning Test",
        status="Completed",
        score=f"{correct}/{total}"
    )
    db.add(log)
    
    db.commit()
    db.refresh(new_score)
    
    return {
        "correct": correct,
        "total": total,
        "percentage": percentage
    }

@router.get("/history")
def get_history(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    scores = db.query(AptitudeScore).filter(AptitudeScore.user_id == current_user.id).all()
    return scores
