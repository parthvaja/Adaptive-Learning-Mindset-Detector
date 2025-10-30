import os

def test_project_structure():
    """Test that all required files and directories exist"""
    
    # Test backend structure
    backend_files = [
        "backend/main.py",
        "backend/database.py",
        "backend/requirements.txt",
        "backend/routes/students.py",
        "backend/routes/survey.py",
        "backend/routes/notes.py",
        "backend/models/student.py",
        "backend/models/survey_response.py",
        "backend/models/teacher_note.py",
        "backend/nlp/mindset_detector.py",
        "backend/nlp/feedback_generator.py"
    ]
    
    # Test frontend structure
    frontend_files = [
        "frontend/src/main.jsx",
        "frontend/src/App.jsx",
        "frontend/src/index.css",
        "frontend/src/pages/Dashboard.jsx",
        "frontend/src/pages/AddStudent.jsx",
        "frontend/src/pages/Survey.jsx",
        "frontend/src/pages/StudentProfile.jsx",
        "frontend/src/components/StudentCard.jsx",
        "frontend/src/components/Navbar.jsx",
        "frontend/src/components/NotesForm.jsx",
        "frontend/src/services/api.js",
        "frontend/package.json",
        "frontend/vite.config.js"
    ]
    
    # Test documentation files
    doc_files = [
        "README.md",
        "DOCUMENTATION.md",
        "DATABASE_SCHEMA.md",
        "NLP_SETUP.md",
        "PROJECT_STRUCTURE.md",
        ".env.example",
        "sample_data.json",
        "LICENSE"
    ]
    
    missing_files = []
    
    for file_path in backend_files + frontend_files + doc_files:
        if not os.path.exists(file_path):
            missing_files.append(file_path)
    
    if missing_files:
        print("Missing files:")
        for file_path in missing_files:
            print(f"  - {file_path}")
        return False
    else:
        print("All required files are present!")
        return True

if __name__ == "__main__":
    success = test_project_structure()
    if success:
        print("Project structure test passed!")
    else:
        print("Project structure test failed!")