import * as Comment from "../models/comment.model.js";

export const getComments = async (req, res) => {
  try {
    const comments = await Comment.findAll();
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener comentarios", error });
  }
};

export const getCommentById = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await Comment.findByPk(id);

    if (!comment)
      return res.status(404).json({ message: "Comentario no encontrado" });

    res.json(comment);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el comentario", error });
  }
};

export const createComment = async (req, res) => {
  try {
    const { correo, usuario, contenido } = req.body;

    const newComment = await Comment.create({
      correo,
      usuario,
      contenido,
    });

    res.status(201).json(newComment);
  } catch (error) {
    res.status(500).json({ message: "Error al crear comentario", error });
  }
};

export const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { contenido } = req.body;

    const comment = await Comment.findByPk(id);

    if (!comment)
      return res.status(404).json({ message: "Comentario no encontrado" });

    comment.content = content;
    await comment.save();

    res.json(comment);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar comentario", error });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findByPk(id);

    if (!comment)
      return res.status(404).json({ message: "Comentario no encontrado" });

    await comment.destroy();

    res.json({ message: "Comentario eliminado" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar comentario", error });
  }
};
