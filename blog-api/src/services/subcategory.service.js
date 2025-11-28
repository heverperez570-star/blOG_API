import pool from '../config/database.js';

export const existSubcategory = async (id) => {
    const [rows] = await pool.query('SELECT id FROM subcategorias WHERE id = ?', [id]);
    return rows[0] || null;
}

export const getSubcategoryByName = async (nombre) => {
    const [rows] = await pool.query('SELECT nombre FROM subcategorias WHERE nombre = ?', [nombre]);
    return rows[0] || null;
}