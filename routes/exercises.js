// Handles CRUD
const express = require('express');
const router = express.Router();
const Exercise = require('../models/Exercise');

// READ: Fetch all exercise documents and render the public directory
router.get('/', async (req, res, next) => {
  try {
    const exercises = await Exercise.find().sort({ createdAt: -1 });
    res.render('exercises/index', { title: 'Exercise Directory', exercises });
  } catch (err) {
    next(err);
  }
});

// CREATE (Form): Display blank form to add a new exercise
router.get('/add', (req, res) => {
  res.render('exercises/add', { title: 'Add Exercise' });
});

// CREATE (Submit): Save new exercise document into MongoDB
router.post('/add', async (req, res, next) => {
  try {
    await Exercise.create(req.body);
    res.redirect('/exercises');
  } catch (err) {
    next(err);
  }
});

// UPDATE (Form): Fetch existing exercise by ID and pre-fill edit form
router.get('/edit/:id', async (req, res, next) => {
  try {
    const exercise = await Exercise.findById(req.params.id);
    res.render('exercises/edit', { title: 'Edit Exercise', exercise });
  } catch (err) {
    next(err);
  }
});

// UPDATE (Submit): Save edited fields back to MongoDB
router.post('/edit/:id', async (req, res, next) => {
  try {
    await Exercise.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/exercises');
  } catch (err) {
    next(err);
  }
});

// DELETE: Delete an exercise document by ID
router.get('/delete/:id', async (req, res, next) => {
  try {
    await Exercise.findByIdAndDelete(req.params.id);
    res.redirect('/exercises');
  } catch (err) {
    next(err);
  }
});

module.exports = router;