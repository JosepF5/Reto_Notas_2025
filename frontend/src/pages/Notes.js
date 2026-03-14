import React, { useState, useEffect } from "react";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
  toggleArchiveNote,
} from "../services/noteService";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [showArchived, setShowArchived] = useState(false);

  // Carga inicial de notas
  useEffect(() => {
    async function fetchNotes() {
      const data = await getNotes();
      setNotes(data);
    }
    fetchNotes();
  }, []);

  // Guardar o actualizar nota
  const handleSaveNote = async (note) => {
    if (selectedNote) {
      const updatedNote = await updateNote(selectedNote.id, note);
      setNotes(
        notes.map((n) => (n.id === selectedNote.id ? updatedNote : n))
      );
      setSelectedNote(null);
    } else {
      const newNote = await createNote(note);
      setNotes([...notes, newNote]);
    }
  };

  // Eliminar una nota
  const handleDeleteNote = async (id) => {
    await deleteNote(id);
    setNotes(notes.filter((n) => n.id !== id));
  };

  // Editar una nota
  const handleEditNote = (note) => {
    setSelectedNote(note);
  };

  // Archivar/Desarchivar una nota
  const handleArchiveNote = async (id) => {
    const updatedNote = await toggleArchiveNote(id);
    setNotes(notes.map((n) => (n.id === id ? updatedNote : n)));
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Mis Notas</h1>

      <div className="flex justify-between items-center mb-4">
        <NoteForm onSaveNote={handleSaveNote} selectedNote={selectedNote} />
        <button
          onClick={() => setShowArchived(!showArchived)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {showArchived ? "Ver Activas" : "Ver Archivadas"}
        </button>
      </div>

      <NoteList
        notes={notes.filter((n) => n.archived === showArchived)}
        onEdit={handleEditNote}
        onDelete={handleDeleteNote}
        onArchive={handleArchiveNote}
      />
    </div>
  );
}
