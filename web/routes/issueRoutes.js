const express = require('express');
const Issue = require('../models/Issue');

const router = express.Router();

// Add issue
router.post('/add', async (req, res) => {
  try {
    const issue = new Issue(req.body);
    await issue.save();
    res.json({ message: 'Issue added successfully' });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get all issues
router.get('/', async (req, res) => {
  const issues = await Issue.find();
  res.json(issues);
});

// Update issue
router.put('/:id', async (req, res) => {
  await Issue.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: 'Issue updated' });
});

// Delete issue
router.delete('/:id', async (req, res) => {
  await Issue.findByIdAndDelete(req.params.id);
  res.json({ message: 'Issue deleted' });
});

module.exports = router;

