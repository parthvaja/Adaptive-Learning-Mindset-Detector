# Adaptive Learning Mindset Detector (ALMD)

A full-stack web application that helps teachers assess and track their students' learning mindsets (growth vs fixed) using survey responses and teacher notes.

## 🧠 Features

- **Teacher Dashboard**: Clean card-style layout showing all students with their mindset scores
- **Student Management**: Add and view student information
- **Mindset Survey**: 10-15 question Likert scale survey to assess learning mindset
- **NLP Analysis**: Text analysis of open-ended responses and teacher notes
- **Student Profiles**: Detailed view with mindset trend charts and teacher notes
- **Feedback Generation**: Actionable teaching suggestions based on mindset analysis

## 🏗️ Tech Stack

### Frontend
- React.js with Vite
- Tailwind CSS for styling
- React Router for navigation
- Axios for API communication
- Recharts for data visualization

### Backend
- FastAPI (Python)
- SQLModel/SQLAlchemy for ORM
- SQLite (development) / PostgreSQL (production)
- Pydantic for data validation
- Hugging Face Transformers for NLP (optional enhancement)

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm 8+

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

4. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

5. Start the backend server:
   ```bash
   uvicorn main:app --reload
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

## 🧪 Testing with Sample Data

You can use the following sample data to test the application:

### Sample Student Data
```json
{
  "name": "Alex Johnson",
  "age": 14,
  "class_name": "8th Grade",
  "gender": "Male"
}
```

### Sample Survey Response
```json
{
  "student_id": 1,
  "score": 75,
  "mindset_type": "Growth",
  "feedback": "This student demonstrates a strong growth mindset. They embrace challenges and view effort as a path to mastery."
}
```

### Sample Teacher Note
```json
{
  "student_id": 1,
  "note_text": "Alex shows great persistence when facing difficult problems. He asks thoughtful questions and seeks feedback to improve.",
  "analyzed_score": 82,
  "suggestion": "Encourage this student to continue embracing challenges and learning from mistakes."
}
```

## 📊 Database Schema

See [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) for detailed information about the database structure.

## 🤖 NLP Enhancement

To enhance the NLP capabilities with Hugging Face or OpenAI:

1. Follow the setup guide in [NLP_SETUP.md](NLP_SETUP.md)
2. Add your API keys to the `.env` file
3. Replace the placeholder NLP modules with the enhanced versions

## 🚀 Deployment

### Backend
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

### Frontend
```bash
npm run build
```
Then serve the `dist` folder with your preferred web server.

## 🧰 Optional Add-ons

- Authentication (JWT or simple email login)
- Docker setup for containerized deployment
- API documentation via FastAPI Swagger UI at http://localhost:8000/docs
- Light/dark mode toggle in dashboard

## 📈 Future Enhancements

- Student-side access
- Adaptive feedback generation
- Role-based login
- Class/group analytics
- Export reports to PDF
- Email notifications
- Mobile-responsive design improvements

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.