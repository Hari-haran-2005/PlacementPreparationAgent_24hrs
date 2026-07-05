from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class CodingProblemStub(BaseModel):
    stub: str
    sampleSolution: Optional[str] = None

class CodingProblemSchema(BaseModel):
    id: str
    title: str
    difficulty: str
    category: str
    solveCount: str
    description: str
    constraints: str
    languages: Dict[str, CodingProblemStub]
    testCases: List[Dict[str, Any]]
    acceptance_rate: Optional[float] = 50.0

    class Config:
        from_attributes = True

class SolutionSubmitRequest(BaseModel):
    problem_id: str
    code: str
    language: str

class SolutionSubmitResponse(BaseModel):
    status: str
    testCasesRun: int
    testCasesPassed: int
    runTimeMs: int
    memoryUsageKb: Optional[int] = None
