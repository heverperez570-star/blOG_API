import { Router } from "express";
import {
  createFavorite,
  getFavorites,
  getFavoriteById,
  deleteFavorite,
} from "../controllers/favoriteComment.controller.js";

const router = Router();

router.post("/", createFavorite);
router.get("/", getFavorites);
router.get("/:id", getFavoriteById);
router.delete("/:id", deleteFavorite);

export default router;
