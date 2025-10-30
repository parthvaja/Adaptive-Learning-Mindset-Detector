import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import NotesForm from '../components/NotesForm'
import { 
  getStudent, 
  getStudentSurveyResponses, 
  getStudentNotes, 
  createTeacherNote 
} from '../services/api'

const StudentProfile = () => {
  const { studentId } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [surveyResponses, setSurveyResponses] = useState([])
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [submittingNote, setSubmittingNote] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch student data
        const studentResponse = await getStudent(studentId)
        setStudent(studentResponse.data)

        // Fetch survey responses
        const surveyResponse = await getStudentSurveyResponses(studentId)
        setSurveyResponses(surveyResponse.data)

        // Fetch teacher notes
        const notesResponse = await getStudentNotes(studentId)
        setNotes(notesResponse.data)
        
        setLoading(false)
      } catch (err) {
        setError('Failed to load student data')
        console.error('Error fetching student data:', err)
        setLoading(false)
      }
    }

    fetchData()
  }, [studentId])

  const handleAddNote = async (noteText) => {
    setSubmittingNote(true)
    setError('')

    try {
      // In a real implementation, we would analyze the note with NLP
      // For now, we'll just save the note
      const noteData = {
        student_id: parseInt(studentId),
        note_text: noteText,
        // These would be populated by NLP analysis in a real implementation
        analyzed_score: null,
        suggestion: null
      }

      const response = await createTeacherNote(noteData)
      setNotes([response.data, ...notes])
    } catch (err) {
      setError('Failed to add note')
      console.error('Error adding note:', err)
    } finally {
      setSubmittingNote(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Prepare data for the chart
  const chartData = surveyResponses.map(response => ({
    date: formatDate(response.timestamp),
    score: response.score
  })).reverse()

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-800 text-sm">{error}</p>
        </div>
      </div>
    )
  }

  const latestSurvey = surveyResponses.length > 0 ? surveyResponses[surveyResponses.length - 1] : null

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 hover:text-blue-800 mb-4 flex items-center"
        >
          ← Back to Dashboard
        </button>
        
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{student?.name}</h1>
            <p className="text-gray-600 mt-1">
              Age: {student?.age} | Class: {student?.class_name}
              {student?.gender && ` | Gender: ${student?.gender}`}
            </p>
          </div>
          
          <Link
            to={`/survey/${studentId}`}
            className="btn btn-primary"
          >
            Conduct Survey
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column - Student info and latest survey */}
        <div className="lg:col-span-1 space-y-8">
          {/* Mindset Score Card */}
          {latestSurvey && (
            <div className="card">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Current Mindset Score</h2>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-4xl font-bold text-gray-900">
                    {latestSurvey.score}<span className="text-xl text-gray-500">/100</span>
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Last updated: {formatDate(latestSurvey.timestamp)}
                  </p>
                </div>
                <span className={`badge ${
                  latestSurvey.mindset_type === 'Growth' ? 'badge-growth' :
                  latestSurvey.mindset_type === 'Mixed' ? 'badge-mixed' : 'badge-fixed'
                }`}>
                  {latestSurvey.mindset_type}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-700">{latestSurvey.feedback}</p>
              </div>
            </div>
          )}

          {/* Student Info Card */}
          <div className="card">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Student Information</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="text-gray-900">{student?.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Age</p>
                <p className="text-gray-900">{student?.age}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Class</p>
                <p className="text-gray-900">{student?.class_name}</p>
              </div>
              {student?.gender && (
                <div>
                  <p className="text-sm text-gray-500">Gender</p>
                  <p className="text-gray-900">{student?.gender}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-500">Added</p>
                <p className="text-gray-900">{formatDateTime(student?.created_at)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - Chart and notes */}
        <div className="lg:col-span-2 space-y-8">
          {/* Mindset Trend Chart */}
          <div className="card">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Mindset Trend</h2>
            {chartData.length > 0 ? (
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">No survey data available yet</p>
                <Link
                  to={`/survey/${studentId}`}
                  className="btn btn-primary mt-4"
                >
                  Conduct First Survey
                </Link>
              </div>
            )}
          </div>

          {/* Teacher Notes */}
          <div className="card">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Teacher Notes</h2>
            
            {/* Add Note Form */}
            <NotesForm 
              onSubmit={handleAddNote} 
              submitting={submittingNote} 
            />

            {/* Notes List */}
            <div className="space-y-4">
              {notes.length > 0 ? (
                notes.map((note) => (
                  <div key={note.id} className="border border-gray-200 rounded-md p-4">
                    <p className="text-gray-700">{note.note_text}</p>
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-xs text-gray-500">
                        {formatDateTime(note.date)}
                      </p>
                      {note.analyzed_score !== null && (
                        <span className="text-xs font-medium">
                          Analyzed Score: {note.analyzed_score}/100
                        </span>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">
                  No notes added yet. Add your first observation above.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentProfile