import json
from sqlmodel import Session
from database import engine, create_db_and_tables
from models.student import Student
from models.survey_response import SurveyResponse
from models.teacher_note import TeacherNote

def load_sample_data():
    # Create tables
    create_db_and_tables()
    
    # Load sample data
    with open('../sample_data.json', 'r') as f:
        data = json.load(f)
    
    with Session(engine) as session:
        # Create students
        students = []
        for student_data in data['students']:
            student = Student(**student_data)
            session.add(student)
            students.append(student)
        
        session.commit()
        
        # Refresh students to get IDs
        for student in students:
            session.refresh(student)
        
        # Create survey responses
        for survey_data in data['survey_responses']:
            survey = SurveyResponse(**survey_data)
            session.add(survey)
        
        # Create teacher notes
        for note_data in data['teacher_notes']:
            note = TeacherNote(**note_data)
            session.add(note)
        
        session.commit()
    
    print("Sample data loaded successfully!")

if __name__ == "__main__":
    load_sample_data()