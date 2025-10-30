#!/bin/bash

echo "Setting up Adaptive Learning Mindset Detector..."

# Setup backend
echo "Setting up backend..."
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python init_db.py
cd ..

# Setup frontend
echo "Setting up frontend..."
cd frontend
npm install
cd ..

echo "Setup complete!"
echo ""
echo "To run the application:"
echo "1. Start the backend: cd backend && source venv/bin/activate && python main.py"
echo "2. Start the frontend: cd frontend && npm run dev"