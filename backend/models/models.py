from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, JSON
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    full_name = Column(String, nullable=False)
    hashed_password = Column(String, nullable=False)
    target_role = Column(String)
    target_companies = Column(JSON, default=list)
    skills = Column(JSON, default=list)
    is_active = Column(Boolean, default=True)
    joined_date = Column(DateTime(timezone=True), server_default=func.now())
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    resumes = relationship("ResumeAnalysis", back_populates="user")
    coding_submissions = relationship("CodingSubmission", back_populates="user")
    aptitude_scores = relationship("AptitudeScore", back_populates="user")
    interview_sessions = relationship("InterviewSession", back_populates="user")
    roadmaps = relationship("LearningRoadmap", back_populates="user")
    daily_tasks = relationship("DailyTask", back_populates="user")
    progress = relationship("Progress", back_populates="user", uselist=False)
    achievements = relationship("Achievement", back_populates="user")
    bookmarks = relationship("Bookmark", back_populates="user")
    activity_logs = relationship("ActivityLog", back_populates="user")

class ResumeAnalysis(Base):
    __tablename__ = "resume_analysis"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    filename = Column(String)
    ats_score = Column(Integer)
    skills_found = Column(JSON, default=list)
    skills_missing = Column(JSON, default=list)
    suggestions = Column(JSON, default=list)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="resumes")

class CodingProblem(Base):
    __tablename__ = "coding_problems"

    id = Column(String, primary_key=True, index=True)
    title = Column(String, index=True)
    difficulty = Column(String) # Easy, Medium, Hard
    category = Column(String) # Arrays, DP, Graph, etc.
    description = Column(String)
    solveCount = Column(String, default="12.5K")
    constraints = Column(String, default="")
    companies = Column(JSON, default=list)
    languages = Column(JSON, default=dict)
    testCases = Column(JSON, default=list)
    acceptance_rate = Column(Float)
    
    submissions = relationship("CodingSubmission", back_populates="problem")

class CodingSubmission(Base):
    __tablename__ = "coding_submissions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    problem_id = Column(String, ForeignKey("coding_problems.id"))
    language = Column(String)
    code = Column(String)
    status = Column(String) # Accepted, Wrong Answer, TLE, Compile Error
    runtime = Column(Integer) # ms
    memory = Column(Integer) # KB
    submitted_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="coding_submissions")
    problem = relationship("CodingProblem", back_populates="submissions")

class AptitudeQuestion(Base):
    __tablename__ = "aptitude_questions"

    id = Column(Integer, primary_key=True, index=True)
    category = Column(String) # Quantitative, Logical, Verbal
    subcategory = Column(String)
    question = Column(String)
    options = Column(JSON, default=list)
    correct_index = Column(Integer)
    explanation = Column(String)
    difficulty = Column(String)
    hint = Column(String, default="")
    shortcut = Column(String, default="")

class AptitudeScore(Base):
    __tablename__ = "aptitude_scores"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    category = Column(String)
    score = Column(Integer)
    total = Column(Integer)
    percentage = Column(Integer)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="aptitude_scores")

class InterviewSession(Base):
    __tablename__ = "interview_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    role = Column(String)
    interview_type = Column(String)
    questions = Column(JSON, default=list)
    feedbacks = Column(JSON, default=dict)
    overall_score = Column(Integer)
    duration = Column(Integer) # seconds
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="interview_sessions")

class LearningRoadmap(Base):
    __tablename__ = "learning_roadmaps"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    target_role = Column(String)
    dream_company = Column(String)
    weeks_plan = Column(JSON, default=list)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    user = relationship("User", back_populates="roadmaps")

class DailyTask(Base):
    __tablename__ = "daily_tasks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    task_type = Column(String) # coding, aptitude, etc.
    description = Column(String)
    is_completed = Column(Boolean, default=False)
    xp_points = Column(Integer, default=0)
    date = Column(DateTime(timezone=True))
    completed_at = Column(DateTime(timezone=True), nullable=True)

    user = relationship("User", back_populates="daily_tasks")

class Progress(Base):
    __tablename__ = "progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True)
    resume_score = Column(Integer, default=0)
    coding_score = Column(Integer, default=0)
    aptitude_score = Column(Integer, default=0)
    interview_score = Column(Integer, default=0)
    communication_score = Column(Integer, default=0)
    overall_score = Column(Integer, default=0)
    xp = Column(Integer, default=0)
    level = Column(Integer, default=1)
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    user = relationship("User", back_populates="progress")

class Achievement(Base):
    __tablename__ = "achievements"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    badge_name = Column(String)
    badge_icon = Column(String)
    description = Column(String)
    earned_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="achievements")

class Bookmark(Base):
    __tablename__ = "bookmarks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    item_type = Column(String) # coding_problem, aptitude_question
    item_id = Column(Integer)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="bookmarks")

class ActivityLog(Base):
    __tablename__ = "activity_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    activity_type = Column(String)
    title = Column(String)
    status = Column(String)
    score = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="activity_logs")
