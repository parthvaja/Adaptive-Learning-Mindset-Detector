from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session, select
from typing import List
from models.student import Student, StudentCreate, StudentRead, StudentUpdate
from database import get_session

router = APIRouter()

@router.post("/", response_model=StudentRead)
def create_student(student: StudentCreate, session: Session = Depends(get_session)):
    db_student = Student.from_orm(student)
    session.add(db_student)
    session.commit()
    session.refresh(db_student)
    return db_student

@router.get("/", response_model=List[StudentRead])
def read_students(session: Session = Depends(get_session)):
    students = session.exec(select(Student)).all()
    return students

@router.get("/{student_id}", response_model=StudentRead)
def read_student(student_id: int, session: Session = Depends(get_session)):
    student = session.get(Student, student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

@router.patch("/{student_id}", response_model=StudentRead)
def update_student(student_id: int, student: StudentUpdate, session: Session = Depends(get_session)):
    db_student = session.get(Student, student_id)
    if not db_student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    student_data = student.dict(exclude_unset=True)
    for key, value in student_data.items():
        setattr(db_student, key, value)
    
    db_student.updated_at = db_student.updated_at  # This will update the timestamp
    session.add(db_student)
    session.commit()
    session.refresh(db_student)
    return db_student

@router.delete("/{student_id}")
def delete_student(student_id: int, session: Session = Depends(get_session)):
    student = session.get(Student, student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    session.delete(student)
    session.commit()
    return {"ok": True}