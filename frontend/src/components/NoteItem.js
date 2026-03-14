import React from "react";

export default function NoteItem({ note, onEdit, onDelete, onArchive }) {
  return (
    <div className="p-4 border rounded shadow">
      <h2 className="font-bold text-xl">{note.title}</h2>
      <p className="text-gray-700">{note.content}</p>
      <div className="mt-4 flex justify-between">
        <button
          onClick={() => onEdit(note)}
          className="mr-2 bg-yellow-500 text-white px-3 py-1 rounded"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(note.id)}
          className="mr-2 bg-red-500 text-white px-3 py-1 rounded"
        >
          Eliminar
        </button>
        <button
          onClick={() => onArchive(note.id)}
          className={`${
            note.archived ? "bg-green-500" : "bg-gray-500"
          } text-white px-3 py-1 rounded`}
        >
          {note.archived ? "Desarchivar" : "Archivar"}
        </button>
      </div>
    </div>
  );
}
