import React, { useState, useEffect } from "react";

export default function NoteForm({ onSaveNote, selectedNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Rellena el formulario si se selecciona una nota
  useEffect(() => {
    if (selectedNote) {
      setTitle(selectedNote.title);
      setContent(selectedNote.content);
    }
  }, [selectedNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && content) {
      onSaveNote({ title, content });
      setTitle("");
      setContent("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        placeholder="Título"
        className="block w-full p-2 mb-2 border rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Contenido"
        className="block w-full p-2 mb-2 border rounded"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {selectedNote ? "Actualizar Nota" : "Añadir Nota"}
      </button>
    </form>
  );
}
