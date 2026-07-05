from pydantic import BaseModel, EmailStr
from typing import List, Optional

class ProfileUpdate(BaseModel):
    fullName: str
    email: EmailStr
    targetRole: Optional[str] = "Software Engineer"
    targetCompanies: Optional[List[str]] = []
    skills: Optional[List[str]] = []

class ProfileResponse(BaseModel):
    fullName: str
    email: str
    targetRole: str
    targetCompanies: List[str]
    skills: List[str]
    joinedDate: str
