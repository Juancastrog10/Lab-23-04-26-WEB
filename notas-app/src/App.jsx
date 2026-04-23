import Sidebar from './components/Sidebar'
import NoteForm from './features/notes/NoteForm'
import NotesList from './features/notes/NotesList'

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Mis Notas</h1>
      </header>

      <div className="app-body">
        <Sidebar />
        <main className="app-main">
          <NoteForm />
          <NotesList />
        </main>
      </div>
    </div>
  )
}
