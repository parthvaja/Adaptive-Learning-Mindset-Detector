import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Student endpoints
export const getStudents = () => api.get('/students')
export const getStudent = (id) => api.get(`/students/${id}`)
export const createStudent = (student) => api.post('/students', student)
export const updateStudent = (id, student) => api.patch(`/students/${id}`, student)
export const deleteStudent = (id) => api.delete(`/students/${id}`)

// Survey endpoints
export const getMindsetQuestions = () => api.get('/survey/questions')
export const createSurveyResponse = (response) => api.post('/survey', response)
export const getStudentSurveyResponses = (studentId) => api.get(`/survey/${studentId}`)
export const getLatestSurveyResponse = (studentId) => api.get(`/survey/latest/${studentId}`)

// Notes endpoints
export const createTeacherNote = (note) => api.post('/notes', note)
export const getStudentNotes = (studentId) => api.get(`/notes/${studentId}`)
export const getLatestTeacherNote = (studentId) => api.get(`/notes/latest/${studentId}`)

export default api