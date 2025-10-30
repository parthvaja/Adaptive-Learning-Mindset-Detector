from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session, select
from typing import List
from models.teacher_note import TeacherNote, TeacherNoteCreate, TeacherNoteRead
from database import get_session

router = APIRouter()

@router.post("/", response_model=TeacherNoteRead)
def create_teacher_note(note: TeacherNoteCreate, session: Session = Depends(get_session)):
    # In a real app, we would analyze the note text using NLP
    # For now, we'll just save the provided data
    db_note = TeacherNote.from_orm(note)
    session.add(db_note)
    session.commit()
    session.refresh(db_note)
    return db_note

@router.get("/{student_id}", response_model=List[TeacherNoteRead])
def read_teacher_notes(student_id: int, session: Session = Depends(get_session)):
    notes = session.exec(
        select(TeacherNote).where(TeacherNote.student_id == student_id)
    ).all()
    return notes

@router.get("/latest/{student_id}", response_model=TeacherNoteRead)
def read_latest_teacher_note(student_id: int, session: Session = Depends(get_session)):
    note = session.exec(
        select(TeacherNote)
        .where(TeacherNote.student_id == student_id)
        .order_by(TeacherNote.date.desc())
    ).first()
    if not note:
        raise HTTPException(status_code=404, detail="No teacher note found for this student")
    return note