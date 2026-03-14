import { supabase } from '../config/supabase.js';

// Obtener todas las notas
export const getNotes = async (req, res) => {
    const { data, error } = await supabase.from("Notes").select("*");
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
};

// Crear una nueva nota
export const createNote = async (req, res) => {
    const { title, content } = req.body;
  
    // Validación de Entrada
    if (!title || !content) {
      return res.status(400).json({ error: "El título y el contenido son obligatorios." });
    }
  
    try {
      // Inserta y selecciona datos
      const { data, error } = await supabase
        .from("Notes")
        .insert([{ title, content }])
        .select();
        
      if (error) {
        console.error("Error al insertar la nota:", error.message);
        return res.status(500).json({ error: error.message });
      }
  
      console.log("Nota creada correctamente:", data);
      res.status(201).json(data[0]); // Devuelve el primer registro
    } catch (err) {
      console.error("Error inesperado:", err);
      res.status(500).json({ error: "Error inesperado en el servidor." });
    }
  };

// Actualizar una nota
export const updateNote = async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  // Validación de Entrada
  if (!title || !content) {
    return res.status(400).json({ error: "El título y el contenido son obligatorios." });
  }

  try {
    // Actualiza la nota y selecciona los datos actualizados
    const { data, error } = await supabase
      .from("Notes")
      .update({ title, content })
      .eq("id", id)
      .select(); // <--- Asegura que se devuelvan los datos

    if (error) {
      console.error("Error al actualizar la nota:", error.message);
      return res.status(500).json({ error: error.message });
    }

    if (!data || data.length === 0) {
      console.error("Nota no encontrada");
      return res.status(404).json({ error: "Nota no encontrada" });
    }

    console.log("Nota actualizada correctamente:", data);
    res.status(200).json(data[0]);
  } catch (err) {
    console.error("Error inesperado:", err);
    res.status(500).json({ error: "Error inesperado en el servidor." });
  }
};

// Eliminar una nota
export const deleteNote = async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase.from('Notes').delete().eq('id', id);

  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: 'Nota eliminada' });
};

// Archivar/Desarchivar Nota
export const toggleArchiveNote = async (req, res) => {
  const { id } = req.params;

  try {
    // Obtiene la nota actual
    const { data: existingNote, error: fetchError } = await supabase
      .from("Notes")
      .select("archived")
      .eq("id", id)
      .single();

    if (fetchError || !existingNote) {
      return res.status(404).json({ error: "Nota no encontrada" });
    }

    // Alterna el estado de archivo
    const newArchivedState = !existingNote.archived;

    const { data, error } = await supabase
      .from("Notes")
      .update({ archived: newArchivedState })
      .eq("id", id)
      .select();

    if (error) {
      console.error("Error al archivar la nota:", error.message);
      return res.status(500).json({ error: error.message });
    }

    console.log("Nota actualizada correctamente:", data);
    res.status(200).json(data[0]);
  } catch (err) {
    console.error("Error inesperado:", err);
    res.status(500).json({ error: "Error inesperado en el servidor." });
  }
};
