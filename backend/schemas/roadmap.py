from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class RoadmapCurrentResponse(BaseModel):
    targetRole: str
    dreamCompany: str
    currentWeek: int
    totalWeeks: int
    overallCompletion: int
    generatedAt: str

class RoadmapGenerateRequest(BaseModel):
    targetRole: str
    dreamCompany: str

class RoadmapGenerateResponse(BaseModel):
    success: bool
    message: str
    roadmapId: int

class DailyTaskSchema(BaseModel):
    id: int
    type: str
    description: str
    xp: int
    completed: bool

class TaskCompleteResponse(BaseModel):
    success: bool
    xp_gained: int
