import pool from '../config/database.js';

export const getAllBlogs = async() => {
    const [rows] = await pool.query('SELECT b.id, b.titulo, b.contenido b.imagen, u.nombre AS nombre_usuario, c.nombre AS nombre_cateoria, s.nombre AS nombre_subcategoria, b.created-at FROM blogs b INNER JOIN usuarios u ON b.id-usuario = u.id INNER JOIN categoria c ON b.id_categoria =c.id INNER JOIN subcategoria s on b.id-subcategoria = s.id  ORDER BY b.created_at DESC');
    return
}

export const getBlogId = async(id) => {
    const[rows] = await pool.query('SELECT b.id, b.titulo, b.contenido b.imagen, u.nombre AS nombre_usuario, c.nombre AS nombre_cateoria, s.nombre AS nombre_subcategoria, b.created-at FROM blogs b INNER JOIN usuarios u ON b.id-usuario = u.id INNER JOIN categoria c ON b.id_categoria =c.id INNER JOIN subcategoria s on b.id-subcategoria = s.id WHERE b.id =?', [id]);
    return rows [0];
}

export const createBlog = async (blog) =>{
    const { titulo, contenido, imagen, id_usuario, id_categoria, id_subcategoria} = blog;
    const [result ] = await pool.query(' INSERT INTO blogs (titulo, contenido, imagen, id_usuario, id_categoria, id_subcategoria) VALUES (?,?,?,?,?,?)', [ titulo, contenido, imagen, id_usuario, id_categoria, id_subcategoria]);
    return {id: result.insertId, data:result }
}

export const updateBlog = async (blog) =>{
    const[ result ] = await pool.query('UPDATE blogs SET titulo = ?, contenido = ?, imagen = ?, id-categoria = ?, id_subcategoria = ? WHERE id = ?', [titulo, contenido, imagen, id_categoria, id_subcategoria, id]);
    return { result }
}

export const deleteBlog = async (id) => {
    const [ result ] = await pool.query ('DELETE FROM blogs WHERE id = ?', [id]);
    return result.affectedRows;
}