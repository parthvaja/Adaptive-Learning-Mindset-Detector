import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import StudentCard from '../components/StudentCard'
import { getStudents, getLatestSurveyResponse } from '../services/api'

const Dashboard = () => {
  const [students, setStudents] = useState([])
  const [surveyData, setSurveyData] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all students
        const studentsResponse = await getStudents()
        setStudents(studentsResponse.data)

        // Fetch latest survey for each student
        const surveyDataMap = {}
        for (const student of studentsResponse.data) {
          try {
            const surveyResponse = await getLatestSurveyResponse(student.id)
            surveyDataMap[student.id] = surveyResponse.data
          } catch (error) {
            // No survey data for this student, which is fine
            surveyDataMap[student.id] = null
          }
        }
        setSurveyData(surveyDataMap)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching data:', error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
        <Link to="/add-student" className="btn btn-primary">
          Add Student
        </Link>
      </div>

      {students.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No students yet</h3>
          <p className="text-gray-500 mb-4">Add your first student to get started</p>
          <Link to="/add-student" className="btn btn-primary">
            Add Student
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              latestSurvey={surveyData[student.id]}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard