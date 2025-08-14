import pool from '../db.js';

const allowedSort = new Set(['id', 'name', 'created_at', 'updated_at']);
const allowedOrder = new Set(['asc', 'desc', 'ASC', 'DESC']);

export async function list(req, res, next) {
  try {
    const { search = '', sort = 'created_at', order = 'desc', page = 1, limit = 10 } = req.query;
    const safeSort = allowedSort.has(sort) ? sort : 'created_at';
    const safeOrder = allowedOrder.has(order) ? order : 'DESC';
    const p = Math.max(parseInt(page, 10) || 1, 1);
    const l = Math.max(parseInt(limit, 10) || 10, 1);
    const offset = (p - 1) * l;

    const where = search ? 'WHERE name LIKE ? OR description LIKE ?' : '';
    const params = search ? [`%${search}%`, `%${search}%`] : [];

    const [rows] = await pool.query(
      `SELECT * FROM products ${where} ORDER BY ${safeSort} ${safeOrder} LIMIT ? OFFSET ?`,
      [...params, l, offset]
    );
    const [countRows] = await pool.query(
      `SELECT COUNT(*) as total FROM products ${where}`,
      params
    );
    const total = countRows[0].total;

    res.json({ data: rows, meta: { total, page: p, limit: l, pages: Math.ceil(total / l) } });
  } catch (err) {
    next(err);
  }
}

export async function getOne(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid id' });
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const { name, description = '' } = req.body || {};
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return res.status(400).json({ error: 'Name is required' });
    }
    const [result] = await pool.query(
      'INSERT INTO products (name, description) VALUES (?, ?)',
      [name.trim(), description]
    );
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
}

export async function update(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid id' });
    const { name, description } = req.body || {};
    const [existing] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ error: 'Product not found' });

    const newName = (typeof name === 'string' && name.trim().length > 0) ? name.trim() : existing[0].name;
    const newDesc = (typeof description === 'string') ? description : existing[0].description;

    await pool.query(
      'UPDATE products SET name = ?, description = ? WHERE id = ?',
      [newName, newDesc, id]
    );
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid id' });
    const [existing] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ error: 'Product not found' });
    await pool.query('DELETE FROM products WHERE id = ?', [id]);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}