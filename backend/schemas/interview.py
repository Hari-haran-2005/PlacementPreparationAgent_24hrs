from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class InterviewRole(BaseModel):
    id: str
    name: str
    desc: str

class InterviewStartRequest(BaseModel):
    role_id: str

class InterviewQuestionSchema(BaseModel):
    id: int
    text: str

class InterviewStartResponse(BaseModel):
    sessionId: str
    questions: List[InterviewQuestionSchema]
    roleName: str

class InterviewSubmitAnswerRequest(BaseModel):
    session_id: str
    question_id: int
    answer: str

class InterviewMetrics(BaseModel):
    relevance: int
    grammar: int
    clarity: int
    vocabulary: int

class InterviewSubmitAnswerResponse(BaseModel):
    score: int
    feedback: str
    suggestions: str
    metrics: InterviewMetrics
