import React, { useState } from 'react'

const NotesForm = ({ onSubmit, submitting }) => {
  const [noteText, setNoteText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (noteText.trim() && onSubmit) {
      onSubmit(noteText)
      setNoteText('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex items-start space-x-3">
        <div className="flex-grow">
          <label htmlFor="note" className="sr-only">Add a note</label>
          <textarea
            id="note"
            rows={3}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            className="form-input w-full"
            placeholder="Add your observations about this student's learning mindset..."
            disabled={submitting}
          />
        </div>
        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting || !noteText.trim()}
            className="btn btn-primary"
          >
            {submitting ? 'Adding...' : 'Add Note'}
          </button>
        </div>
      </div>
    </form>
  )
}

export default NotesForm