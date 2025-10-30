from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from routes import students, survey, notes
from database import create_db_and_tables

app = FastAPI(
    title="Adaptive Learning Mindset Detector",
    description="API for tracking student learning mindsets",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(students.router, prefix="/students", tags=["students"])
app.include_router(survey.router, prefix="/survey", tags=["survey"])
app.include_router(notes.router, prefix="/notes", tags=["notes"])

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

@app.get("/")
async def root():
    return {"message": "Adaptive Learning Mindset Detector API"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)