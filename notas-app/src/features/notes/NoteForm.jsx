import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addNote } from './notesSlice'

export default function NoteForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    const t = title.trim()
    const d = description.trim()
    if (!t || !d) return

    dispatch(addNote(t, d))
    setTitle('')
    setDescription('')
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>Crear nota</h2>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Descripción"
        rows="3"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit" disabled={!title.trim() || !description.trim()}>
        Agregar nota
      </button>
    </form>
  )
}
