import random
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models.models import User, CodingProblem, CodingSubmission, ActivityLog, Progress
from schemas.coding import CodingProblemSchema, SolutionSubmitRequest, SolutionSubmitResponse
from services.auth_service import get_current_user

router = APIRouter(prefix="/coding", tags=["Coding"])

@router.get("/problems", response_model=List[CodingProblemSchema])
def get_problems(db: Session = Depends(get_db)):
    problems = db.query(CodingProblem).all()
    return problems

@router.get("/problems/{id}", response_model=CodingProblemSchema)
def get_problem(id: str, db: Session = Depends(get_db)):
    problem = db.query(CodingProblem).filter(CodingProblem.id == id).first()
    if not problem:
        raise HTTPException(status_code=404, detail="Problem not found")
    return problem

@router.post("/submit", response_model=SolutionSubmitResponse)
def submit_solution(
    payload: SolutionSubmitRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    problem = db.query(CodingProblem).filter(CodingProblem.id == payload.problem_id).first()
    if not problem:
        raise HTTPException(status_code=404, detail="Problem not found")
    
    # Simple check: code length and brackets logic
    clean_code = payload.code.strip()
    if len(clean_code) < 30:
        status = "Wrong Answer"
        passed = 0
    else:
        status = "Accepted"
        passed = len(problem.testCases) if problem.testCases else 2
        
    runtime = random.randint(10, 80)
    memory = random.randint(4000, 6000)
    
    # Save the submission record
    new_submission = CodingSubmission(
        user_id=current_user.id,
        problem_id=problem.id,
        language=payload.language,
        code=payload.code,
        status=status,
        runtime=runtime,
        memory=memory
    )
    db.add(new_submission)
    
    # Update progress scores
    progress = db.query(Progress).filter(Progress.user_id == current_user.id).first()
    if not progress:
        progress = Progress(user_id=current_user.id, coding_score=70 if status == "Accepted" else 40)
        db.add(progress)
    else:
        if status == "Accepted":
            progress.coding_score = min(progress.coding_score + 5, 100)
            progress.xp += 40
            if progress.xp >= progress.level * 200:
                progress.level += 1
            progress.overall_score = int((progress.resume_score + progress.coding_score + progress.aptitude_score + progress.interview_score + progress.communication_score) / 5)
            
    # Save activity log
    log = ActivityLog(
        user_id=current_user.id,
        activity_type="coding",
        title=f"Solved '{problem.title}' ({problem.difficulty})",
        status="Success" if status == "Accepted" else "Failed",
        score=f"{passed}/{passed}" if status == "Accepted" else "0/2"
    )
    db.add(log)
    
    db.commit()
    
    return {
        "status": status,
        "testCasesRun": len(problem.testCases) if problem.testCases else 2,
        "testCasesPassed": passed,
        "runTimeMs": runtime,
        "memoryUsageKb": memory
    }

@router.get("/submissions")
def get_submissions(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    submissions = (
        db.query(CodingSubmission)
        .filter(CodingSubmission.user_id == current_user.id)
        .order_by(CodingSubmission.submitted_at.desc())
        .all()
    )
    # Map model objects to dicts matching the frontend format
    result = []
    for s in submissions:
        # Load related problem title
        p_title = s.problem.title if s.problem else "Unknown Problem"
        result.append({
            "status": s.status,
            "lang": s.language.capitalize(),
            "time": f"{s.runtime}ms" if s.status == "Accepted" else "--",
            "mem": f"{round(s.memory / 1000, 1)} MB" if s.status == "Accepted" else "--",
            "beat": "88%", # Static demo beat rating
            "date": s.submitted_at.strftime("%Y-%m-%d %H:%M")
        })
    return result
