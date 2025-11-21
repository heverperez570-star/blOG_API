import pool  from "../config/database";

export const favoriteExistsShema = async (id) => {
    const [rows] = await pool.query('SELECT id FROM favoritos WHERE id = ?', [id]);
    return rows[0] || null;
}