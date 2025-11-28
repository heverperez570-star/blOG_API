import pool from "../config/database.js";

// Obtener todos los comentarios
export const getAllComments = async () => {
  const [rows] = await pool.query("SELECT * FROM comments");
  return rows;
};

// Obtener comentario por ID
export const getCommentById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM comments WHERE id = ?", [id]);
  return rows[0];
};

// Crear comentario
export const createComment = async ({ correo, usuario, contenido }) => {
  const [result] = await pool.query(
    "INSERT INTO comments (correo, usuario, contenido) VALUES (?, ?, ?)",
    [correo, usuario, contenido]
  );

  return {
    id: result.insertId,
    correo,
    usuario,
    contenido,
  };
};

// Actualizar comentario
export const updateComment = async (id, contenido) => {
  await pool.query("UPDATE comments SET contenido = ? WHERE id = ?", [
    contenido,
    id,
  ]);
};

// Eliminar comentario
export const deleteComment = async (id) => {
  await pool.query("DELETE FROM comments WHERE id = ?", [id]);
};
