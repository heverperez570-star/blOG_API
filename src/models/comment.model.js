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
export const createComment = async ({ post_id, user_id, content }) => {
  const [result] = await pool.query(
    "INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)",
    [post_id, user_id, content]
  );

  return {
    id: result.insertId,
    post_id,
    user_id,
    content,
  };
};

// Actualizar comentario
export const updateComment = async (id, content) => {
  await pool.query("UPDATE comments SET content = ? WHERE id = ?", [
    content,
    id,
  ]);
};

// Eliminar comentario
export const deleteComment = async (id) => {
  await pool.query("DELETE FROM comments WHERE id = ?", [id]);
};
