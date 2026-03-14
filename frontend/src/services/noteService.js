const API_URL = process.env.REACT_APP_API_URL;

// Obtener todas las notas
export const getNotes = async () => {
  const response = await fetch(API_URL);
  return await response.json();
};

// Crear una nueva nota
export const createNote = async (note) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(note),
  });
  return await response.json();
};

// Actualizar una nota existente
export const updateNote = async (id, note) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(note),
  });

  const data = await response.json();

  if (!data) {
    throw new Error("Error al actualizar la nota.");
  }

  return data;
};

// Eliminar una nota
export const deleteNote = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  return await response.json();
};

export const toggleArchiveNote = async (id) => {
  const response = await fetch(`${API_URL}/archive/${id}`, {
    method: "PUT",
  });
  const data = await response.json();

  if (!data) {
    throw new Error("Error al archivar/desarchivar la nota.");
  }

  return data;
};
