from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from typing import Dict, Any

from database import get_db
from models.models import User, ResumeAnalysis, ActivityLog, Progress
from schemas.resume import ResumeAnalysisResponse
from services.auth_service import get_current_user
from services.ai_service import AIService

router = APIRouter(prefix="/resume", tags=["Resume"])

@router.post("/analyze", response_model=ResumeAnalysisResponse)
async def analyze_resume(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if not file.filename.endswith(('.pdf', '.docx', '.txt', '.doc')):
        raise HTTPException(status_code=400, detail="Invalid file type. Please upload a PDF, TXT or Word document.")
    
    # Read content to simulate parse (we just read name or basic size context)
    try:
        content = await file.read()
        text_content = content.decode("utf-8", errors="ignore")
    except Exception:
        text_content = ""
        
    analysis = AIService.analyze_resume_ats(file.filename, text_content)
    
    # Save the analysis details to SQLite
    db_analysis = ResumeAnalysis(
        user_id=current_user.id,
        filename=file.filename,
        ats_score=analysis["score"],
        skills_found=analysis["keywords"]["found"],
        skills_missing=analysis["keywords"]["missing"],
        suggestions=analysis["recommendations"]
    )
    db.add(db_analysis)
    
    # Update progress scores
    progress = db.query(Progress).filter(Progress.user_id == current_user.id).first()
    if not progress:
        progress = Progress(user_id=current_user.id, resume_score=analysis["score"])
        db.add(progress)
    else:
        progress.resume_score = analysis["score"]
        progress.xp += 50
        if progress.xp >= progress.level * 200:
            progress.level += 1
        progress.overall_score = int((progress.resume_score + progress.coding_score + progress.aptitude_score + progress.interview_score + progress.communication_score) / 5)
        
    # Activity log
    log = ActivityLog(
        user_id=current_user.id,
        activity_type="resume",
        title="Resume Uploaded & Analyzed",
        status="Completed",
        score=f"{analysis['score']}%"
    )
    db.add(log)
    
    db.commit()
    
    return analysis
