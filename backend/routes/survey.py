from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session, select
from typing import List
from models.survey_response import SurveyResponse, SurveyResponseCreate, SurveyResponseRead
from database import get_session

router = APIRouter()

# Predefined mindset questions (Likert scale)
mindset_questions = [
    "I believe I can always learn new things.",
    "I enjoy challenges because they help me grow.",
    "When I make a mistake, I see it as a learning opportunity.",
    "I prefer easy tasks to avoid failure.",
    "I give up easily when something is difficult.",
    "I believe my intelligence can grow with effort.",
    "I avoid challenges because I'm afraid to fail.",
    "I learn from criticism and feedback.",
    "I feel threatened by others who perform better than me.",
    "I believe effort leads to improvement."
]

@router.get("/questions")
def get_mindset_questions():
    return {"questions": mindset_questions}

@router.post("/", response_model=SurveyResponseRead)
def create_survey_response(survey: SurveyResponseCreate, session: Session = Depends(get_session)):
    # In a real app, we would calculate the score based on answers
    # For now, we'll just save the provided score
    db_survey = SurveyResponse.from_orm(survey)
    session.add(db_survey)
    session.commit()
    session.refresh(db_survey)
    return db_survey

@router.get("/{student_id}", response_model=List[SurveyResponseRead])
def read_survey_responses(student_id: int, session: Session = Depends(get_session)):
    survey_responses = session.exec(
        select(SurveyResponse).where(SurveyResponse.student_id == student_id)
    ).all()
    return survey_responses

@router.get("/latest/{student_id}", response_model=SurveyResponseRead)
def read_latest_survey_response(student_id: int, session: Session = Depends(get_session)):
    survey_response = session.exec(
        select(SurveyResponse)
        .where(SurveyResponse.student_id == student_id)
        .order_by(SurveyResponse.timestamp.desc())
    ).first()
    if not survey_response:
        raise HTTPException(status_code=404, detail="No survey response found for this student")
    return survey_response