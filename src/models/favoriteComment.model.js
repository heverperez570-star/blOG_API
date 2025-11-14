import pool from "../config/database.js";

const FavoriteComment = {
  async create(data) {
    const [result] = await pool.query(
      "INSERT INTO favorites_comments (user_id, comment_id) VALUES (?, ?)",
      [data.user_id, data.comment_id]
    );
    return { id: result.insertId, ...data };
  },

  async findAll() {
    const [rows] = await pool.query("SELECT * FROM favorites_comments");
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query(
      "SELECT * FROM favorites_comments WHERE id = ?",
      [id]
    );
    return rows[0];
  },

  async delete(id) {
    const [result] = await pool.query(
      "DELETE FROM favorites_comments WHERE id = ?",
      [id]
    );
    return result.affectedRows;
  }
};

export default FavoriteComment;
