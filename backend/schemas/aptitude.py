from pydantic import BaseModel
from typing import List, Optional, Dict

class QuestionSchema(BaseModel):
    id: int
    category: str
    subcategory: str
    question: str
    options: List[str]
    correct_index: int
    explanation: str
    difficulty: str
    hint: Optional[str] = ""
    shortcut: Optional[str] = ""

    class Config:
        from_attributes = True

class QuizSubmitRequest(BaseModel):
    category: str
    answers: Dict[int, int]  # key is question index/id, value is chosen option index

class QuizSubmitResponse(BaseModel):
    correct: int
    total: int
    percentage: int

class CategoryResponse(BaseModel):
    id: str
    name: str
    icon: str
    desc: str
