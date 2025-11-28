import * as Blog from '../models/blog.model.js';

export const getBlogs = async(req, res) => {
    try {
        const dataBlogs = await Blog.getAllBlogs();
        res.status(200).json({message: "Los blog han sido obtenidos", data: dataBlogs});
    } catch (error) {
        res.status(500).json({message: "Error al obtener los blogs", error: error});
    }
}

export const getBlog = async(req, res) => {
    try {
        const Blog = await Blog.getBlogId( req.params.id)
        if(!Blog) res.status(404).json({message: "Blog no encontrado"});
        res.status(200).json({message: "Blog encontrado", data: Blog});
    } catch (error) {
        res.status(500).json({message: "Error al obtener los blog", error: error});
    }
}

export const addBlog = async(req, res) => {
    try {
        req.body.image = req.file ? req.file.filename : null;
        const Blog = await Blog.createBlog(req. body);
        res.status(201).json({message:"Blog creado con exito",data:Blog});
    } catch (error) {
        res.status(500).json({message: "Error al crear los blog", error: error});
    }
}

export const editBlog = async (req, res) => {
    try {
        // const { id } = req.params;
        // const {titulo, contenido, id_usuario, id_categoria, id_subcategoria} = req.body;
        req.body.image = req.file ? req.file.filename : null;
        const result = await Blog.updateBlog(req.params.id, req.body);
        res.status(200).json({message: "blog actualizado", data: result})
    } catch (error) {
         res.status(500).json({message: "Error al actualizar los blog", error: error});
    }
}

export const removeBlog = async (req, res) => {
    try {
        await Blog.deleteBlog(req.params.id);
        res.status(200).json({message:"el blog ha sido eliminado"});
    } catch (error) {
        res.status(500).json({message: "Error al eliminar el blog", error: error});
    }
}