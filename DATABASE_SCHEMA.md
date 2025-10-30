# Database Schema

## Overview
The Adaptive Learning Mindset Detector uses a SQLite database (in development) with the following tables:

## Tables

### Student
Stores basic information about each student.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY | Unique identifier for the student |
| name | TEXT | NOT NULL | Student's full name |
| age | INTEGER | NOT NULL | Student's age |
| class_name | TEXT | NOT NULL | Student's class or grade |
| gender | TEXT | OPTIONAL | Student's gender |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | When the student record was created |
| updated_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | When the student record was last updated |

### SurveyResponse
Stores the results of mindset surveys conducted for students.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY | Unique identifier for the survey response |
| student_id | INTEGER | FOREIGN KEY (Student.id) | Reference to the student |
| score | INTEGER | NOT NULL (0-100) | Mindset score calculated from survey |
| mindset_type | TEXT | NOT NULL | Categorized mindset type (Growth, Mixed, Fixed) |
| feedback | TEXT | NOT NULL | Generated feedback based on the score |
| timestamp | DATETIME | DEFAULT CURRENT_TIMESTAMP | When the survey was completed |

### TeacherNote
Stores notes added by teachers about students, with optional NLP analysis.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY | Unique identifier for the note |
| student_id | INTEGER | FOREIGN KEY (Student.id) | Reference to the student |
| note_text | TEXT | NOT NULL | Teacher's note about the student |
| analyzed_score | INTEGER | OPTIONAL (0-100) | NLP-analyzed mindset score from note |
| suggestion | TEXT | OPTIONAL | NLP-generated suggestion for the teacher |
| date | DATETIME | DEFAULT CURRENT_TIMESTAMP | When the note was added |

## Relationships
- One Student can have many SurveyResponses
- One Student can have many TeacherNotes
- Each SurveyResponse belongs to one Student
- Each TeacherNote belongs to one Student