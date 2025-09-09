const express = require("express");
const router = express.Router();
const mysql = require("mysql2");

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", 
  database: "movies_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("Connected to MySQL database");
});

// GET /movies → Retrieve all movies
router.get("/", (req, res) => {
  db.query("SELECT * FROM movies", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST /movies → Add a new movie
router.post("/", (req, res) => {
  const { title, director, genre, release_year, rating } = req.body;
  const sql = "INSERT INTO movies (title, director, genre, release_year, rating) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [title, director, genre, release_year, rating], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Movie added successfully", id: result.insertId });
  });
});

// PUT /movies/:id → Update existing movie
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title, director, genre, release_year, rating } = req.body;
  const sql = "UPDATE movies SET title=?, director=?, genre=?, release_year=?, rating=? WHERE id=?";
  db.query(sql, [title, director, genre, release_year, rating, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Movie updated successfully" });
  });
});

// DELETE /movies/:id → Delete a movie
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM movies WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Movie deleted successfully" });
  });
});

module.exports = router;