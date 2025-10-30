from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime

class SurveyResponseBase(SQLModel):
    student_id: int
    score: int  # 0-100
    mindset_type: str  # Growth, Mixed, Fixed
    feedback: str

class SurveyResponse(SurveyResponseBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class SurveyResponseCreate(SurveyResponseBase):
    pass

class SurveyResponseRead(SurveyResponseBase):
    id: int
    timestamp: datetime