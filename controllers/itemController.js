const pool = require('../db');

exports.getItems = async (req, res) => {
  const result = await pool.query('SELECT * FROM items');
  res.json(result.rows);
};

exports.createItem = async (req, res) => {
  const { title, description } = req.body;
  const result = await pool.query('INSERT INTO items (title, description) VALUES ($1, $2) RETURNING *', [title, description]);
  res.status(201).json(result.rows[0]);
};

exports.updateItem = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  const result = await pool.query('UPDATE items SET title = $1, description = $2 WHERE id = $3 RETURNING *', [title, description, id]);
  res.json(result.rows[0]);
};
exports.deleteItem = async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM items WHERE id = $1', [id]);
  res.json({ message: 'Item deleted' });
};
