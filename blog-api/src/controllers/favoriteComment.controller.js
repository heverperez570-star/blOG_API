import FavoriteComment from "../models/favoriteComment.model.js";

export const createFavorite = async (req, res) => {
  try {
    const { user_id, comment_id } = req.body;

    const newFav = await FavoriteComment.create({ user_id, comment_id });

    res.status(201).json({
      message: "Comentario agregado a favoritos",
      data: newFav
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getFavorites = async (req, res) => {
  try {
    const data = await FavoriteComment.findAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getFavoriteById = async (req, res) => {
  try {
    const fav = await FavoriteComment.findById(req.params.id);
    if (!fav) {
      return res.status(404).json({ message: "Favorito no encontrado" });
    }
    res.json(fav);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteFavorite = async (req, res) => {
  try {
    const deleted = await FavoriteComment.delete(req.params.id);
    if (deleted === 0) {
      return res.status(404).json({ message: "Favorito no encontrado" });
    }
    res.json({ message: "Favorito eliminado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
