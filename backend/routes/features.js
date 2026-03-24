const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { featureValidationRules, statusValidationRules, validate } = require('../middleware/validation');

// GET /api/features - Get all feature requests (with optional status filter)
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    let query = 'SELECT * FROM feature_requests';
    const params = [];

    if (status && ['Open', 'In Progress', 'Completed'].includes(status)) {
      query += ' WHERE status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC';

    const [rows] = await pool.query(query, params);

    res.json({
      success: true,
      count: rows.length,
      data: rows,
    });
  } catch (error) {
    console.error('GET /features error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// GET /api/features/:id - Get single feature request
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM feature_requests WHERE id = ?', [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Feature request not found' });
    }

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('GET /features/:id error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// POST /api/features - Create new feature request
router.post('/', featureValidationRules, validate, async (req, res) => {
  try {
    const { title, description, priority, status } = req.body;

    const [result] = await pool.query(
      'INSERT INTO feature_requests (title, description, priority, status) VALUES (?, ?, ?, ?)',
      [title.trim(), description.trim(), priority, status || 'Open']
    );

    const [newFeature] = await pool.query('SELECT * FROM feature_requests WHERE id = ?', [result.insertId]);

    res.status(201).json({
      success: true,
      message: 'Feature request created successfully',
      data: newFeature[0],
    });
  } catch (error) {
    console.error('POST /features error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// PUT /api/features/:id - Update feature request
router.put('/:id', featureValidationRules, validate, async (req, res) => {
  try {
    const { title, description, priority, status } = req.body;

    const [existing] = await pool.query('SELECT id FROM feature_requests WHERE id = ?', [req.params.id]);
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Feature request not found' });
    }

    await pool.query(
      'UPDATE feature_requests SET title = ?, description = ?, priority = ?, status = ? WHERE id = ?',
      [title.trim(), description.trim(), priority, status, req.params.id]
    );

    const [updated] = await pool.query('SELECT * FROM feature_requests WHERE id = ?', [req.params.id]);

    res.json({
      success: true,
      message: 'Feature request updated successfully',
      data: updated[0],
    });
  } catch (error) {
    console.error('PUT /features/:id error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// PATCH /api/features/:id/status - Update status only
router.patch('/:id/status', statusValidationRules, validate, async (req, res) => {
  try {
    const { status } = req.body;

    const [existing] = await pool.query('SELECT id FROM feature_requests WHERE id = ?', [req.params.id]);
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Feature request not found' });
    }

    await pool.query('UPDATE feature_requests SET status = ? WHERE id = ?', [status, req.params.id]);

    const [updated] = await pool.query('SELECT * FROM feature_requests WHERE id = ?', [req.params.id]);

    res.json({
      success: true,
      message: 'Status updated successfully',
      data: updated[0],
    });
  } catch (error) {
    console.error('PATCH /features/:id/status error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// DELETE /api/features/:id - Delete feature request
router.delete('/:id', async (req, res) => {
  try {
    const [existing] = await pool.query('SELECT id FROM feature_requests WHERE id = ?', [req.params.id]);
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Feature request not found' });
    }

    await pool.query('DELETE FROM feature_requests WHERE id = ?', [req.params.id]);

    res.json({ success: true, message: 'Feature request deleted successfully' });
  } catch (error) {
    console.error('DELETE /features/:id error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

module.exports = router;
