import pool from "../db.js"

const Game = {
  findAll: async () => {
    const result = await pool.query(
      "SELECT * FROM games ORDER BY created_at DESC"
    )
    return result.rows
  },

  findById: async (id) => {
    const result = await pool.query(
      "SELECT * FROM games WHERE id = $1",
      [id]
    )
    return result.rows[0]
  },

  search: async (query) => {
    const result = await pool.query(
      "SELECT * FROM games WHERE title ILIKE $1",
      [`%${query}%`]
    )
    return result.rows
  },

  create: async ({ title, pict, description, genre }) => {
    const result = await pool.query(
      "INSERT INTO games (title, pict, description, genre) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, pict, description, genre]
    )
    return result.rows[0]
  },

  update: async (id, fields) => {
    const { title, pict, description, genre } = fields
    const result = await pool.query(
      "UPDATE games SET title = COALESCE($1, title), pict = COALESCE($2, pict), description = COALESCE($3, description), genre = COALESCE($4, genre) WHERE id = $5 RETURNING *",
      [title, pict, description, genre, id]
    )
    return result.rows[0]
  },

  delete: async (id) => {
    const result = await pool.query(
      "DELETE FROM games WHERE id = $1 RETURNING *",
      [id]
    )
    return result.rows[0]
  },

  toggleLike: async (id, liked) => {
    const operator = liked ? "likes + 1" : "GREATEST(likes - 1, 0)"
    const result = await pool.query(
      `UPDATE games SET likes = ${operator} WHERE id = $1 RETURNING *`,
      [id]
    )
    return result.rows[0]
  }
}

export default Game
