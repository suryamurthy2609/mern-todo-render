const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// GET all
router.get('/', async (req, res) => {
  try { res.json(await Todo.find().sort({createdAt:-1})); }
  catch (e) { res.status(500).json({ message: e.message }); }
});

// POST create
router.post('/', async (req, res) => {
  try {
    const todo = new Todo({ title: req.body.title });
    res.status(201).json(await todo.save());
  } catch (e) { res.status(400).json({ message: e.message }); }
});

// PATCH update
router.patch('/:id', async (req, res) => {
  try {
    const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
