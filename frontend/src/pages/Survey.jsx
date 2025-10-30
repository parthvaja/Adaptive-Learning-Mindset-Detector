import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMindsetQuestions, createSurveyResponse, getStudent } from '../services/api'

const Survey = () => {
  const { studentId } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [openEndedResponse, setOpenEndedResponse] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch student data
        const studentResponse = await getStudent(studentId)
        setStudent(studentResponse.data)

        // Fetch mindset questions
        const questionsResponse = await getMindsetQuestions()
        setQuestions(questionsResponse.data.questions)
        
        // Initialize answers
        const initialAnswers = {}
        questionsResponse.data.questions.forEach((_, index) => {
          initialAnswers[index] = 3 // Default to "Neutral"
        })
        setAnswers(initialAnswers)
        
        setLoading(false)
      } catch (err) {
        setError('Failed to load survey data')
        console.error('Error fetching survey data:', err)
        setLoading(false)
      }
    }

    fetchData()
  }, [studentId])

  const handleAnswerChange = (questionIndex, value) => {
    setAnswers({
      ...answers,
      [questionIndex]: parseInt(value)
    })
  }

  const calculateScore = () => {
    // In a real implementation, this would be more sophisticated
    // For now, we'll calculate a simple average
    const total = Object.values(answers).reduce((sum, value) => sum + value, 0)
    const average = total / Object.keys(answers).length
    
    // Convert 1-5 scale to 0-100 scale
    return Math.round((average - 1) * 25)
  }

  const determineMindsetType = (score) => {
    if (score >= 70) return 'Growth'
    if (score >= 30) return 'Mixed'
    return 'Fixed'
  }

  const generateFeedback = (mindsetType) => {
    const feedbacks = {
      Growth: "This student demonstrates a strong growth mindset. They embrace challenges and view effort as a path to mastery.",
      Mixed: "This student shows a mixed mindset. They have some growth-oriented thinking but may sometimes avoid challenges.",
      Fixed: "This student tends toward a fixed mindset. They may avoid challenges and give up easily when facing difficulties."
    }
    return feedbacks[mindsetType] || "Continue supporting this student's learning journey."
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      // Calculate score and mindset type
      const score = calculateScore()
      const mindsetType = determineMindsetType(score)
      const feedback = generateFeedback(mindsetType)
      
      // Create survey response
      const surveyData = {
        student_id: parseInt(studentId),
        score,
        mindset_type: mindsetType,
        feedback
      }
      
      await createSurveyResponse(surveyData)
      
      // Redirect to student profile
      navigate(`/student/${studentId}`)
    } catch (err) {
      setError('Failed to submit survey')
      console.error('Error submitting survey:', err)
    } finally {
      setSubmitting(false)
    }
  }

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

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Learning Mindset Survey</h1>
        {student && (
          <p className="text-gray-600 mt-2">
            For: <span className="font-medium">{student.name}</span>
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6">
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Please answer the following questions about {student?.name}'s learning mindset:
            </h2>
            
            <div className="space-y-6">
              {questions.map((question, index) => (
                <div key={index} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                  <p className="text-gray-900 font-medium mb-4">
                    {index + 1}. {question}
                  </p>
                  
                  <div className="grid grid-cols-5 gap-2">
                    {[
                      { value: 1, label: "Strongly Disagree" },
                      { value: 2, label: "Disagree" },
                      { value: 3, label: "Neutral" },
                      { value: 4, label: "Agree" },
                      { value: 5, label: "Strongly Agree" }
                    ].map((option) => (
                      <div key={option.value} className="flex flex-col items-center">
                        <label className="text-center cursor-pointer">
                          <input
                            type="radio"
                            name={`question-${index}`}
                            value={option.value}
                            checked={answers[index] === option.value}
                            onChange={() => handleAnswerChange(index, option.value)}
                            className="sr-only"
                          />
                          <div className={`w-full py-2 px-3 rounded-md text-sm font-medium ${
                            answers[index] === option.value
                              ? 'bg-blue-100 text-blue-800 border border-blue-300'
                              : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                          }`}>
                            {option.value}
                          </div>
                          <span className="block mt-1 text-xs text-gray-500">
                            {option.label}
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="openEnded" className="block text-sm font-medium text-gray-700 mb-2">
              Additional observations about {student?.name}'s learning approach:
            </label>
            <textarea
              id="openEnded"
              rows={4}
              value={openEndedResponse}
              onChange={(e) => setOpenEndedResponse(e.target.value)}
              className="form-input w-full"
              placeholder="Please share any additional observations about this student's mindset, behavior, or responses during the survey..."
            />
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mt-6">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        <div className="mt-8 flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary"
          >
            {submitting ? 'Submitting...' : 'Submit Survey'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Survey