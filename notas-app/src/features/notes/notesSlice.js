import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    addNote: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      prepare(title, description) {
        return {
          payload: {
            id: nanoid(),
            title,
            description,
            createdAt: new Date().toISOString(),
          },
        }
      },
    },
    deleteNote(state, action) {
      state.items = state.items.filter((n) => n.id !== action.payload)
    },
  },
})

// Selectores reutilizables
export const selectAllNotes = (state) => state.notes.items
export const selectNotesCount = (state) => state.notes.items.length
export const selectLastNote = (state) => {
  const items = state.notes.items
  return items.length > 0 ? items[items.length - 1] : null
}

export const { addNote, deleteNote } = notesSlice.actions
export default notesSlice.reducer
