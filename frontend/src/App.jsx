import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import AddStudent from './pages/AddStudent'
import Survey from './pages/Survey'
import StudentProfile from './pages/StudentProfile'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add-student" element={<AddStudent />} />
          <Route path="/survey/:studentId" element={<Survey />} />
          <Route path="/student/:studentId" element={<StudentProfile />} />
        </Routes>
      </div>
    </div>
  )
}

export default App