#!/bin/bash

# Initialize database
echo "Initializing database..."
python init_db.py

# Start the server
echo "Starting backend server..."
uvicorn main:app --host 0.0.0.0 --port 8000 --reload