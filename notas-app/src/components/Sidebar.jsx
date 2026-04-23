import { useSelector } from 'react-redux'
import { selectNotesCount, selectLastNote } from '../features/notes/notesSlice'

export default function Sidebar() {
  const total = useSelector(selectNotesCount)
  const lastNote = useSelector(selectLastNote)

  return (
    <aside className="sidebar">
      <h2>Resumen</h2>

      <div className="stat">
        <span className="stat-label">Total de notas</span>
        <span className="stat-value">{total}</span>
      </div>

      <div className="stat">
        <span className="stat-label">Última nota</span>
        <span className="stat-value stat-value--text">
          {lastNote ? lastNote.title : 'Ninguna aún'}
        </span>
      </div>
    </aside>
  )
}
