import Game from "../models/gameModel.js"

export const getAllGames = async (req, res) => {
  try {
    const games = await Game.findAll()
    res.json(games)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const getGameById = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id)
    if (!game) return res.status(404).json({ error: "Game not found" })
    res.json(game)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const searchGames = async (req, res) => {
  try {
    const { q } = req.query
    if (!q) return res.status(400).json({ error: "Query parameter 'q' is required" })
    const games = await Game.search(q)
    res.json(games)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const createGame = async (req, res) => {
  try {
    const { title, pict, description, genre } = req.body
    if (!title) return res.status(400).json({ error: "Title is required" })
    const game = await Game.create({ title, pict, description, genre })
    res.status(201).json(game)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const updateGame = async (req, res) => {
  try {
    const game = await Game.update(req.params.id, req.body)
    if (!game) return res.status(404).json({ error: "Game not found" })
    res.json(game)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const deleteGame = async (req, res) => {
  try {
    const game = await Game.delete(req.params.id)
    if (!game) return res.status(404).json({ error: "Game not found" })
    res.json({ message: "Game deleted" })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const toggleLikeGame = async (req, res) => {
  try {
    const { liked } = req.body
    const game = await Game.toggleLike(req.params.id, liked)
    res.json(game)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
