import { Router } from "express"
import {
  getAllGames,
  getGameById,
  searchGames,
  createGame,
  updateGame,
  deleteGame,
  toggleLikeGame
} from "../controllers/gameController.js"

const router = Router()

router.get("/", getAllGames)
router.get("/search", searchGames)
router.get("/:id", getGameById)
router.post("/", createGame)
router.put("/:id", updateGame)
router.delete("/:id", deleteGame)
router.patch("/:id/like", toggleLikeGame)

export default router
