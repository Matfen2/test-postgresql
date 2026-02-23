import express from "express"
import cors from "cors"
import pool from "./db.js"
import gameRoutes from "./routes/gameRoutes.js"

const app = express()
const PORT = process.env.PORT || 3000

// Middlewares
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/games", gameRoutes)

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Test PostgreSQL API" })
})

// Route de test pour vérifier la connexion
app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()")
    res.json({ connected: true, time: result.rows[0].now })
  } catch (err) {
    res.status(500).json({ connected: false, error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})