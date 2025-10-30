# Adaptive Learning Mindset Detector - Final Instructions

## Project Overview
The Adaptive Learning Mindset Detector (ALMD) is a full-stack web application that helps teachers assess and track their students' learning mindsets (growth vs fixed) using survey responses and teacher notes.

## Project Structure
The application is organized into two main components:
- `backend/`: FastAPI application with SQLite database
- `frontend/`: React application with Vite and Tailwind CSS

## Prerequisites
- Python 3.8+
- Node.js 16+
- npm 8+

## Installation Instructions

### Backend Setup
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
   python -c "from database import create_db_and_tables; create_db_and_tables(); print('Database initialized successfully')"
   ```

5. Start the backend server:
   ```bash
   python main.py
   ```

The backend will be available at http://localhost:8000

### Frontend Setup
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

The frontend will be available at http://localhost:3000

## API Documentation
Once the backend is running, you can access the interactive API documentation:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Core Features

### Teacher Dashboard
- View all students in a card-style layout
- See each student's mindset score and type
- Quick access to student profiles and surveys

### Student Management
- Add new students with name, age, class, and optional gender
- View and manage student information

### Mindset Survey
- 10-15 question Likert-scale survey
- Automatic mindset score calculation
- Text analysis of open-ended responses

### Student Profiles
- Detailed student information
- Mindset trend visualization over time
- Teacher notes section with NLP-enhanced insights

## NLP Enhancement
The application includes placeholder NLP modules that can be enhanced with:
1. Hugging Face Transformers (see NLP_SETUP.md)
2. OpenAI API (see NLP_SETUP.md)

## Testing with Sample Data
You can use the data in `sample_data.json` to test the application. The file contains sample students, survey responses, and teacher notes.

## Deployment Options

### Docker Deployment
Use the provided Docker configuration:
```bash
docker-compose up --build
```

### Manual Deployment
1. Backend: `uvicorn main:app --host 0.0.0.0 --port 8000`
2. Frontend: `npm run build` then serve the `dist` folder

## Environment Variables
Create a `.env` file based on `.env.example`:
```
DATABASE_URL=sqlite:///./almd.db
HUGGINGFACE_API_KEY=your_huggingface_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
```

## Future Enhancements
- Student-side access for self-assessment
- Role-based authentication
- Class/group analytics
- Export reports to PDF
- Mobile-responsive design improvements

## Support
For issues with the application, refer to:
- README.md for general information
- DOCUMENTATION.md for comprehensive documentation
- DATABASE_SCHEMA.md for database details
- NLP_SETUP.md for NLP enhancement instructions

The application is ready to use with the basic setup. For enhanced NLP capabilities, follow the instructions in NLP_SETUP.md.