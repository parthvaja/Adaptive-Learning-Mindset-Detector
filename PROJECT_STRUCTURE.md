# Project Structure

## Overall Directory Structure

```
AdaptiveLearningMindsetDetector/
│
├── backend/
│   ├── main.py                 # FastAPI application entry point
│   ├── database.py             # Database connection and setup
│   ├── init_db.py              # Database initialization script
│   ├── populate_sample_data.py # Sample data population script
│   ├── startup.sh              # Backend startup script
│   ├── requirements.txt        # Python dependencies
│   ├── requirements-nlp.txt    # Enhanced NLP dependencies
│   ├── routes/
│   │   ├── students.py         # Student management endpoints
│   │   ├── survey.py           # Survey management endpoints
│   │   └── notes.py            # Teacher notes endpoints
│   ├── models/
│   │   ├── student.py          # Student data model
│   │   ├── survey_response.py  # Survey response data model
│   │   └── teacher_note.py     # Teacher note data model
│   ├── nlp/
│   │   ├── mindset_detector.py # NLP analysis for mindset detection
│   │   └── feedback_generator.py # Feedback generation module
│   └── README.md               # Backend-specific documentation
│
├── frontend/
│   ├── index.html              # Main HTML file
│   ├── package.json            # Node.js dependencies
│   ├── vite.config.js          # Vite configuration
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   ├── postcss.config.js       # PostCSS configuration
│   ├── Dockerfile.frontend     # Frontend Dockerfile
│   ├── src/
│   │   ├── main.jsx            # React entry point
│   │   ├── App.jsx             # Main App component
│   │   ├── index.css           # Global styles
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx   # Dashboard page
│   │   │   ├── AddStudent.jsx  # Add student page
│   │   │   ├── Survey.jsx      # Survey page
│   │   │   └── StudentProfile.jsx # Student profile page
│   │   ├── components/
│   │   │   ├── StudentCard.jsx # Student card component
│   │   │   ├── Navbar.jsx      # Navigation bar component
│   │   │   └── NotesForm.jsx   # Notes form component
│   │   └── services/
│   │       └── api.js          # API service for backend communication
│   └── README.md               # Frontend-specific documentation
│
├── docs/
│   ├── DATABASE_SCHEMA.md      # Database schema documentation
│   ├── NLP_SETUP.md            # NLP enhancement guide
│   └── PROJECT_STRUCTURE.md    # Project structure documentation
│
├── .env.example                # Environment variables template
├── sample_data.json            # Sample data for testing
├── Dockerfile                  # Backend Dockerfile
├── docker-compose.yml          # Docker Compose configuration
├── setup.sh                    # Development setup script
├── README.md                   # Main project documentation
└── LICENSE                     # License information
```

## Backend Structure

The backend follows a modular structure with clear separation of concerns:

- `main.py`: FastAPI application setup and route registration
- `database.py`: Database connection and session management
- `routes/`: API endpoint handlers organized by entity
- `models/`: Data models using SQLModel
- `nlp/`: Natural language processing modules
- Scripts for database initialization and sample data population

## Frontend Structure

The frontend uses a component-based architecture:

- `src/main.jsx`: React application entry point
- `src/App.jsx`: Main application component with routing
- `src/pages/`: Page components for each route
- `src/components/`: Reusable UI components
- `src/services/`: API service for backend communication
- `src/index.css`: Global styles and Tailwind customizations

## Configuration Files

- `.env.example`: Template for environment variables
- `tailwind.config.js`: Tailwind CSS configuration
- `vite.config.js`: Vite build configuration
- `Dockerfile`: Containerization configuration for backend
- `docker-compose.yml`: Multi-container orchestration
- `requirements.txt`: Python dependencies
- `package.json`: Node.js dependencies

This structure promotes maintainability, scalability, and clear separation of concerns between the frontend and backend components.