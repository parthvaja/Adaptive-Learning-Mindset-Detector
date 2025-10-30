import React from 'react'
import { Link } from 'react-router-dom'

const StudentCard = ({ student, latestSurvey }) => {
  // Format date to a more readable format
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  // Get badge class based on mindset type
  const getBadgeClass = (mindsetType) => {
    switch (mindsetType) {
      case 'Growth':
        return 'badge-growth'
      case 'Mixed':
        return 'badge-mixed'
      case 'Fixed':
        return 'badge-fixed'
      default:
        return 'badge-secondary'
    }
  }

  return (
    <div className="card">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-medium text-gray-900">{student.name}</h3>
          <p className="text-sm text-gray-500">
            Age: {student.age} | Class: {student.class_name}
            {student.gender && ` | Gender: ${student.gender}`}
          </p>
        </div>
        <Link
          to={`/student/${student.id}`}
          className="btn btn-secondary text-sm"
        >
          View Profile
        </Link>
      </div>

      {latestSurvey ? (
        <div className="mt-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Mindset Score</p>
              <p className="text-2xl font-bold text-gray-900">
                {latestSurvey.score}/100
              </p>
            </div>
            <span className={getBadgeClass(latestSurvey.mindset_type)}>
              {latestSurvey.mindset_type}
            </span>
          </div>
          <div className="mt-2">
            <p className="text-xs text-gray-500">
              Last updated: {formatDate(latestSurvey.timestamp)}
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <p className="text-sm text-gray-500">No survey data yet</p>
          <Link
            to={`/survey/${student.id}`}
            className="btn btn-primary text-sm mt-2"
          >
            Conduct Survey
          </Link>
        </div>
      )}
    </div>
  )
}

export default StudentCard