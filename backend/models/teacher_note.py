from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime

class TeacherNoteBase(SQLModel):
    student_id: int
    note_text: str
    analyzed_score: Optional[int] = None  # 0-100
    suggestion: Optional[str] = None

class TeacherNote(TeacherNoteBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    date: datetime = Field(default_factory=datetime.utcnow)

class TeacherNoteCreate(TeacherNoteBase):
    pass

class TeacherNoteRead(TeacherNoteBase):
    id: int
    date: datetime