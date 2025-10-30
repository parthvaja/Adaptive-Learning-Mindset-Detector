# Adaptive Learning Mindset Detector - Complete Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Core Features](#core-features)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Installation and Setup](#installation-and-setup)
6. [Database Schema](#database-schema)
7. [API Documentation](#api-documentation)
8. [NLP Implementation](#nlp-implementation)
9. [Frontend Components](#frontend-components)
10. [Deployment](#deployment)
11. [Future Enhancements](#future-enhancements)

## Project Overview

The Adaptive Learning Mindset Detector (ALMD) is a full-stack web application that enables teachers to assess and track their students' learning mindsets. The application uses survey responses and teacher notes to determine whether students have a growth mindset, fixed mindset, or mixed mindset, and provides actionable feedback to support their development.

## Core Features

### Teacher Dashboard
- Clean card-style layout displaying all students
- Each card shows student name, mindset score (0-100), mindset type, and last updated date
- Quick access to student profiles and survey creation

### Student Management
- Add new students with name, age, class, and optional gender
- View and manage student information
- Track student mindset development over time

### Mindset Survey
- 10-15 predefined Likert-scale questions about learning attitudes
- Automatic calculation of mindset scores
- Text analysis of open-ended responses using NLP

### NLP Analysis
- Text classification using Hugging Face transformers or OpenAI API
- Detection of growth vs fixed mindset language patterns
- Generation of personalized teaching suggestions

### Student Profiles
- Detailed view of student information
- Mindset trend visualization over time
- Teacher notes section with NLP-enhanced insights
- Historical survey responses

### Feedback Generation
- Actionable teaching suggestions based on mindset analysis
- Context-aware recommendations for supporting student development
- Continuous feedback loop through teacher notes

## Technology Stack

### Backend
- **FastAPI**: High-performance Python web framework
- **SQLModel**: SQL database toolkit and ORM
- **SQLite**: Lightweight database for development
- **Pydantic**: Data validation and settings management
- **Hugging Face Transformers**: NLP capabilities (optional enhancement)
- **OpenAI API**: Alternative NLP approach (optional enhancement)

### Frontend
- **React**: JavaScript library for building user interfaces
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Declarative routing for React
- **Axios**: Promise-based HTTP client
- **Recharts**: Declarative charting library

## Project Structure

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for detailed information about the directory organization and file structure.

## Installation and Setup

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm 8+

### Quick Setup
```bash
# Clone the repository
git clone <repository-url>
cd AdaptiveLearningMindsetDetector

# Run setup script
./setup.sh
```

### Manual Setup

#### Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Initialize the database:
   ```bash
   python init_db.py
   ```

5. Start the server:
   ```bash
   python main.py
   ```

#### Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Database Schema

See [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) for detailed information about the database structure, tables, and relationships.

## API Documentation

The backend API is built with FastAPI and automatically generates interactive API documentation.

### Accessing Documentation
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### Core Endpoints

#### Students
- `POST /students/` - Create a new student
- `GET /students/` - Retrieve all students
- `GET /students/{id}` - Retrieve a specific student
- `PATCH /students/{id}` - Update a student
- `DELETE /students/{id}` - Delete a student

#### Surveys
- `GET /survey/questions` - Get mindset survey questions
- `POST /survey/` - Submit a survey response
- `GET /survey/{student_id}` - Get all survey responses for a student
- `GET /survey/latest/{student_id}` - Get the latest survey response for a student

#### Notes
- `POST /notes/` - Add a teacher note
- `GET /notes/{student_id}` - Get all notes for a student
- `GET /notes/latest/{student_id}` - Get the latest note for a student

## NLP Implementation

See [NLP_SETUP.md](NLP_SETUP.md) for detailed information about implementing and enhancing the NLP capabilities.

### Current Implementation
The current implementation uses a simple keyword-based analysis to determine mindset orientation from text.

### Enhancement Options
1. **Hugging Face Transformers**: Use pre-trained models for zero-shot classification
2. **OpenAI API**: Leverage GPT models for more sophisticated text analysis

### NLP Modules
- `mindset_detector.py`: Analyzes text to determine mindset orientation
- `feedback_generator.py`: Generates personalized teaching suggestions

## Frontend Components

### Pages
- **Dashboard**: Main teacher interface showing all students
- **AddStudent**: Form for adding new students
- **Survey**: Mindset survey interface
- **StudentProfile**: Detailed student view with trends and notes

### Components
- **StudentCard**: Displays student information and latest mindset score
- **Navbar**: Navigation header
- **NotesForm**: Interface for adding teacher notes

### Services
- **api.js**: Centralized API service for all backend communication

## Deployment

### Docker Deployment
The application includes Docker configuration for containerized deployment:

```bash
# Build and run with Docker Compose
docker-compose up --build
```

### Manual Deployment

#### Backend
```bash
# Production server
uvicorn main:app --host 0.0.0.0 --port 8000
```

#### Frontend
```bash
# Build for production
npm run build

# Serve the dist folder with your preferred web server
```

### Environment Variables
Create a `.env` file based on `.env.example` with your configuration:

```
DATABASE_URL=sqlite:///./almd.db
HUGGINGFACE_API_KEY=your_huggingface_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
```

## Future Enhancements

### Core Features
- Student-side access for self-assessment
- Adaptive feedback generation based on progress
- Role-based authentication and authorization
- Class/group analytics and reporting
- Export reports to PDF and other formats

### Technical Improvements
- PostgreSQL support for production deployments
- Redis caching for improved performance
- Background task processing for NLP analysis
- WebSockets for real-time updates
- Mobile-responsive design enhancements

### NLP Enhancements
- Multi-language support
- Sentiment analysis of teacher notes
- Automated progress tracking through text analysis
- Integration with educational standards frameworks

This documentation provides a comprehensive overview of the Adaptive Learning Mindset Detector application. For specific implementation details, refer to the code and additional documentation files in the repository.