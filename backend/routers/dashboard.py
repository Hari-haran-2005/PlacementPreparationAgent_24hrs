"""
Dashboard router — aggregated stats, activity feed, weekly summary.
"""
from datetime import datetime, timedelta, date
from typing import List, Dict, Any

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from database import get_db
from models.models import (
    User, Progress, ActivityLog, DailyTask,
    CodingSubmission, AptitudeScore, InterviewSession, Achievement,
)
from services.auth_service import get_current_user

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


def _safe_score(val) -> float:
    return round(float(val or 0), 2)


# ─────────────────────────────────────────────
# GET /api/dashboard/stats
# ─────────────────────────────────────────────

@router.get("/stats")
def get_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Return aggregated placement-readiness stats for the logged-in user."""
    progress = db.query(Progress).filter(Progress.user_id == current_user.id).first()

    total_coding = db.query(CodingSubmission).filter(
        CodingSubmission.user_id == current_user.id
    ).count()
    accepted_coding = db.query(CodingSubmission).filter(
        CodingSubmission.user_id == current_user.id,
        CodingSubmission.status == "Accepted",
    ).count()

    total_aptitude = db.query(AptitudeScore).filter(
        AptitudeScore.user_id == current_user.id
    ).count()

    total_interviews = db.query(InterviewSession).filter(
        InterviewSession.user_id == current_user.id
    ).count()

    total_achievements = db.query(Achievement).filter(
        Achievement.user_id == current_user.id
    ).count()

    today = date.today()
    tasks_today = db.query(DailyTask).filter(
        DailyTask.user_id == current_user.id,
        DailyTask.date == today,
    ).all()
    completed_today = sum(1 for t in tasks_today if t.is_completed)

    return {
        "overall_score": _safe_score(progress.overall_score if progress else 0),
        "resume_score": _safe_score(progress.resume_score if progress else 0),
        "coding_score": _safe_score(progress.coding_score if progress else 0),
        "aptitude_score": _safe_score(progress.aptitude_score if progress else 0),
        "interview_score": _safe_score(progress.interview_score if progress else 0),
        "communication_score": _safe_score(progress.communication_score if progress else 0),
        "coding": {
            "total_submissions": total_coding,
            "accepted": accepted_coding,
            "acceptance_rate": round(accepted_coding / total_coding * 100, 1) if total_coding else 0,
        },
        "aptitude": {"sessions_completed": total_aptitude},
        "interviews": {"total_sessions": total_interviews},
        "achievements": {"total_earned": total_achievements},
        "daily_tasks": {
            "total": len(tasks_today),
            "completed": completed_today,
            "pending": len(tasks_today) - completed_today,
        },
        "member_since": str(current_user.joined_date),
    }


# ─────────────────────────────────────────────
# GET /api/dashboard/activity
# ─────────────────────────────────────────────

@router.get("/activity")
def get_activity(
    limit: int = 20,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Return the most recent activity log entries for the user."""
    logs = (
        db.query(ActivityLog)
        .filter(ActivityLog.user_id == current_user.id)
        .order_by(ActivityLog.created_at.desc())
        .limit(min(limit, 100))
        .all()
    )
    return {
        "activities": [
            {
                "id": log.id,
                "type": log.activity_type,
                "title": log.title,
                "status": log.status,
                "score": log.score,
                "created_at": log.created_at.isoformat(),
            }
            for log in logs
        ]
    }


# ─────────────────────────────────────────────
# GET /api/dashboard/weekly-summary
# ─────────────────────────────────────────────

@router.get("/weekly-summary")
def get_weekly_summary(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Return a 7-day summary of user activity."""
    today = datetime.utcnow().date()
    week_ago = today - timedelta(days=6)
    week_ago_dt = datetime.combine(week_ago, datetime.min.time())

    # Coding submissions this week
    coding_this_week = db.query(CodingSubmission).filter(
        CodingSubmission.user_id == current_user.id,
        CodingSubmission.submitted_at >= week_ago_dt,
    ).count()

    # Aptitude sessions this week
    aptitude_this_week = db.query(AptitudeScore).filter(
        AptitudeScore.user_id == current_user.id,
        AptitudeScore.created_at >= week_ago_dt,
    ).count()

    # Interview sessions this week
    interviews_this_week = db.query(InterviewSession).filter(
        InterviewSession.user_id == current_user.id,
        InterviewSession.created_at >= week_ago_dt,
    ).count()

    # Daily tasks completed this week
    tasks_completed = db.query(DailyTask).filter(
        DailyTask.user_id == current_user.id,
        DailyTask.date >= week_ago,
        DailyTask.is_completed == True,
    ).count()

    # XP earned this week
    xp_row = db.query(func.sum(DailyTask.xp_points)).filter(
        DailyTask.user_id == current_user.id,
        DailyTask.date >= week_ago,
        DailyTask.is_completed == True,
    ).scalar()
    xp_earned = int(xp_row or 0)

    # Per-day breakdown for last 7 days
    daily_breakdown: List[Dict] = []
    for i in range(6, -1, -1):
        day = today - timedelta(days=i)
        day_dt_start = datetime.combine(day, datetime.min.time())
        day_dt_end = datetime.combine(day, datetime.max.time())

        day_coding = db.query(CodingSubmission).filter(
            CodingSubmission.user_id == current_user.id,
            CodingSubmission.submitted_at >= day_dt_start,
            CodingSubmission.submitted_at <= day_dt_end,
        ).count()

        daily_breakdown.append({
            "date": str(day),
            "day": day.strftime("%a"),
            "coding_submissions": day_coding,
        })

    return {
        "period": {"start": str(week_ago), "end": str(today)},
        "summary": {
            "coding_submissions": coding_this_week,
            "aptitude_sessions": aptitude_this_week,
            "interview_sessions": interviews_this_week,
            "tasks_completed": tasks_completed,
            "xp_earned": xp_earned,
        },
        "daily_breakdown": daily_breakdown,
    }
