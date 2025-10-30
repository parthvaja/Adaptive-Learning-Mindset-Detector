from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime

class StudentBase(SQLModel):
    name: str
    age: int
    class_name: str
    gender: Optional[str] = None

class Student(StudentBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class StudentCreate(StudentBase):
    pass

class StudentRead(StudentBase):
    id: int
    created_at: datetime
    updated_at: datetime

class StudentUpdate(SQLModel):
    name: Optional[str] = None
    age: Optional[int] = None
    class_name: Optional[str] = None
    gender: Optional[str] = None