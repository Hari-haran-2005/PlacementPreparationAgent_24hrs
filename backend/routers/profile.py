from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Dict, Any

from database import get_db
from models.models import User
from schemas.profile import ProfileResponse, ProfileUpdate
from services.auth_service import get_current_user

router = APIRouter(prefix="", tags=["Profile"])

@router.get("/profile", response_model=ProfileResponse)
def get_profile(current_user: User = Depends(get_current_user)):
    return {
        "fullName": current_user.full_name,
        "email": current_user.email,
        "targetRole": current_user.target_role or "Software Engineer",
        "targetCompanies": current_user.target_companies or ["Google", "Microsoft"],
        "skills": current_user.skills or ["React", "Python"],
        "joinedDate": current_user.joined_date.strftime("%B %Y") if current_user.joined_date else "July 2026"
    }

@router.put("/profile")
def update_profile(
    payload: ProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    current_user.full_name = payload.fullName
    current_user.email = payload.email
    current_user.target_role = payload.targetRole
    current_user.target_companies = payload.targetCompanies
    current_user.skills = payload.skills
    
    db.commit()
    db.refresh(current_user)
    
    return {
        "success": True,
        "profile": {
            "fullName": current_user.full_name,
            "email": current_user.email,
            "targetRole": current_user.target_role,
            "targetCompanies": current_user.target_companies,
            "skills": current_user.skills,
            "joinedDate": current_user.joined_date.strftime("%B %Y") if current_user.joined_date else "July 2026"
        }
    }
