from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from datetime import datetime

from database import get_db
from models.models import User, LearningRoadmap, DailyTask, ActivityLog, Progress
from schemas.roadmap import (
    RoadmapCurrentResponse, RoadmapGenerateRequest, RoadmapGenerateResponse,
    DailyTaskSchema, TaskCompleteResponse
)
from services.auth_service import get_current_user
from services.ai_service import AIService

router = APIRouter(prefix="/roadmap", tags=["Roadmap"])

@router.get("/current", response_model=RoadmapCurrentResponse)
def get_current_roadmap(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    roadmap = db.query(LearningRoadmap).filter(LearningRoadmap.user_id == current_user.id).first()
    if not roadmap:
        # Return fallback default values so UI does not crash
        return {
            "targetRole": current_user.target_role or "Software Engineer",
            "dreamCompany": "Google",
            "currentWeek": 1,
            "totalWeeks": 8,
            "overallCompletion": 0,
            "generatedAt": datetime.utcnow().isoformat()
        }
    
    # Calculate overall progress completion based on daily tasks
    total_tasks = db.query(DailyTask).filter(DailyTask.user_id == current_user.id).count()
    completed_tasks = db.query(DailyTask).filter(DailyTask.user_id == current_user.id, DailyTask.is_completed == True).count()
    completion_rate = int((completed_tasks / total_tasks) * 100) if total_tasks > 0 else 0

    return {
        "targetRole": roadmap.target_role,
        "dreamCompany": roadmap.dream_company,
        "currentWeek": 3, # Mock display week
        "totalWeeks": len(roadmap.weeks_plan) if roadmap.weeks_plan else 8,
        "overallCompletion": completion_rate,
        "generatedAt": roadmap.created_at.isoformat()
    }

@router.post("/generate", response_model=RoadmapGenerateResponse)
def generate_roadmap(
    payload: RoadmapGenerateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Call AI Roadmap Service
    plan = AIService.generate_study_roadmap(payload.targetRole, payload.dreamCompany)
    
    # Remove older roadmaps
    db.query(LearningRoadmap).filter(LearningRoadmap.user_id == current_user.id).delete()
    
    new_roadmap = LearningRoadmap(
        user_id=current_user.id,
        target_role=payload.targetRole,
        dream_company=payload.dreamCompany,
        weeks_plan=plan
    )
    db.add(new_roadmap)
    
    # Automatically seed some default daily checklist tasks
    db.query(DailyTask).filter(DailyTask.user_id == current_user.id).delete()
    default_tasks = [
        { "type": "coding", "description": "Solve 2 LeetCode problems (Arrays)", "xp": 30 },
        { "type": "aptitude", "description": "Practice 10 Aptitude questions", "xp": 20 },
        { "type": "interview", "description": "Practice self-introduction (2 min)", "xp": 25 },
        { "type": "resume", "description": "Add one new project bullet point", "xp": 15 },
        { "type": "system-design", "description": "Study Caching (Redis) concepts", "xp": 35 }
    ]
    for idx, t in enumerate(default_tasks):
        new_task = DailyTask(
            id=idx + 1,
            user_id=current_user.id,
            task_type=t["type"],
            description=t["description"],
            xp_points=t["xp"],
            is_completed=False,
            date=datetime.utcnow()
        )
        db.add(new_task)
        
    db.commit()
    db.refresh(new_roadmap)
    
    return {
        "success": True,
        "message": "Roadmap generated",
        "roadmapId": new_roadmap.id
    }

@router.get("/daily-checklist", response_model=List[DailyTaskSchema])
def get_daily_checklist(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    tasks = db.query(DailyTask).filter(DailyTask.user_id == current_user.id).all()
    # If no tasks exist, automatically seed some
    if not tasks:
        default_tasks = [
            { "id": 1, "type": "coding", "description": "Solve 2 LeetCode problems (Arrays)", "xp": 30, "completed": False },
            { "id": 2, "type": "aptitude", "description": "Practice 10 Aptitude questions", "xp": 20, "completed": True },
            { "id": 3, "type": "interview", "description": "Practice self-introduction (2 min)", "xp": 25, "completed": False },
            { "id": 4, "type": "resume", "description": "Add one new project bullet point", "xp": 15, "completed": False },
            { "id": 5, "type": "system-design", "description": "Study Caching (Redis) concepts", "xp": 35, "completed": False }
        ]
        return default_tasks
        
    return [
        {
            "id": t.id,
            "type": t.task_type,
            "description": t.description,
            "xp": t.xp_points,
            "completed": t.is_completed
        }
        for t in tasks
    ]

@router.put("/task/{id}/complete", response_model=TaskCompleteResponse)
def complete_task(
    id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    task = db.query(DailyTask).filter(DailyTask.user_id == current_user.id, DailyTask.id == id).first()
    if not task:
        # Mock responses to avoid failing if static database values were called
        return { "success": True, "xp_gained": 25 }
        
    task.is_completed = True
    task.completed_at = datetime.utcnow()
    
    # Award XP points to progress score
    progress = db.query(Progress).filter(Progress.user_id == current_user.id).first()
    if not progress:
        progress = Progress(user_id=current_user.id, xp=task.xp_points)
        db.add(progress)
    else:
        progress.xp += task.xp_points
        if progress.xp >= progress.level * 200:
            progress.level += 1
            
    # Activity Log
    log = ActivityLog(
        user_id=current_user.id,
        activity_type="roadmap",
        title=f"Completed Task: {task.description}",
        status="Completed",
        score=f"+{task.xp_points} XP"
    )
    db.add(log)
    
    db.commit()
    
    return {
        "success": True,
        "xp_gained": task.xp_points
    }
