import { useSelector, useDispatch } from 'react-redux'
import { deleteNote, selectAllNotes } from './notesSlice'

export default function NotesList() {
  const notes = useSelector(selectAllNotes)
  const dispatch = useDispatch()

  if (notes.length === 0) {
    return (
      <section className="notes-list">
        <h2>Notas guardadas</h2>
        <p className="empty-state">Aún no hay notas. Agrega la primera.</p>
      </section>
    )
  }

  // Mostramos las más recientes arriba
  const ordered = [...notes].reverse()

  return (
    <section className="notes-list">
      <h2>Notas guardadas</h2>
      <ul>
        {ordered.map((note) => (
          <li key={note.id} className="note-card">
            <div className="note-content">
              <h3>{note.title}</h3>
              <p>{note.description}</p>
            </div>
            <button
              className="btn-delete"
              onClick={() => dispatch(deleteNote(note.id))}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
