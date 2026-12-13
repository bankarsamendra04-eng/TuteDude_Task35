const mongoose = require('mongoose');
const Workout = require('../models/workoutModel');

// GET all workouts (latest first)
const getWorkouts = async (req, res, next) => {
  try {
    const workouts = await Workout.find({}).sort({ createdAt: -1 });
    res.status(200).json(workouts);
  } catch (error) {
    next(error);
  }
};

// POST a new workout
const createWorkout = async (req, res, next) => {
  const { title, load, reps } = req.body || {};

  const emptyFields = [];
  if (typeof title !== 'string' || title.trim() === '') {
    emptyFields.push('title');
  }
  if (load === undefined || load === null || load === '') {
    emptyFields.push('load');
  }
  if (reps === undefined || reps === null || reps === '') {
    emptyFields.push('reps');
  }

  if (emptyFields.length > 0) {
    return res.status(400).json({
      error: 'Please fill in all required fields',
      emptyFields,
    });
  }

  const parsedLoad = Number(load);
  if (!Number.isFinite(parsedLoad) || parsedLoad < 0) {
    return res.status(400).json({
      error: 'Load must be a valid non-negative number',
      emptyFields: ['load'],
    });
  }

  const parsedReps = Number(reps);
  if (!Number.isFinite(parsedReps) || parsedReps <= 0) {
    return res.status(400).json({
      error: 'Reps must be a valid positive number',
      emptyFields: ['reps'],
    });
  }

  try {
    const workout = await Workout.create({
      title: title.trim(),
      load: parsedLoad,
      reps: parsedReps,
    });
    res.status(201).json(workout);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    next(error);
  }
};

// DELETE a workout
const deleteWorkout = async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid workout ID' });
  }

  try {
    const workout = await Workout.findByIdAndDelete(id);

    if (!workout) {
      return res.status(404).json({ error: 'No such workout found' });
    }

    res.status(200).json(workout);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWorkouts,
  createWorkout,
  deleteWorkout,
};
