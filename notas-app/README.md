# 📝 App de Notas - React + Redux Toolkit

Aplicación para crear, ver y eliminar notas, con estado global manejado por Redux Toolkit.

## 🚀 Cómo ejecutar

```bash
npm install
npm run dev
```

Luego abrir el navegador en `http://localhost:5173`.

## 🏗️ Arquitectura

```
src/
├── app/
│   └── store.js              # configureStore de Redux Toolkit
├── features/notes/
│   ├── notesSlice.js         # createSlice: addNote, deleteNote + selectores
│   ├── NoteForm.jsx          # Formulario (useDispatch)
│   └── NotesList.jsx         # Lista con eliminar (useSelector + useDispatch)
├── components/
│   └── Sidebar.jsx           # Resumen reactivo (useSelector)
├── App.jsx                   # Composición sin props
├── main.jsx                  # Provider de Redux
└── index.css
```

## ✅ Requisitos cumplidos

**Redux Toolkit**
- `configureStore` en `src/app/store.js`
- `createSlice` en `src/features/notes/notesSlice.js` con dos reducers: `addNote` y `deleteNote`
- Uso de `prepare` para generar `id` y `createdAt` automáticamente con `nanoid`

**Hooks de react-redux**
- `useSelector` para leer: notas completas, total, última nota
- `useDispatch` para modificar: agregar y eliminar notas

**Sin prop drilling, sin useContext**
- El `Sidebar` se actualiza solo leyendo el estado global - nunca recibe datos por props
- `NoteForm` y `NotesList` se comunican indirectamente a través del store

## 🔁 Flujo de datos

1. El usuario escribe en `NoteForm` → al submit, se despacha `addNote(title, description)`
2. El reducer añade la nota al array del store
3. `NotesList` (suscrito vía `useSelector`) re-renderiza con la nueva nota
4. `Sidebar` (también suscrito) actualiza automáticamente el contador y el título de la última nota
5. Al hacer click en "Eliminar" se despacha `deleteNote(id)` y todos los componentes suscritos reaccionan

## 🧩 Selectores reutilizables

En `notesSlice.js` se exportan selectores en lugar de leer `state.notes.items` directamente en cada componente:

- `selectAllNotes` - lista completa
- `selectNotesCount` - total
- `selectLastNote` - última agregada

Esto mantiene los componentes desacoplados de la forma interna del estado.
