from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class ResumeChecklistItem(BaseModel):
    id: str
    label: str
    found: bool
    scoreContribution: int

class ResumeKeywords(BaseModel):
    missing: List[str]
    found: List[str]

class ResumeAnalysisResponse(BaseModel):
    score: int
    checklist: List[ResumeChecklistItem]
    keywords: ResumeKeywords
    recommendations: List[str]
    ats_breakdown: Dict[str, int]
