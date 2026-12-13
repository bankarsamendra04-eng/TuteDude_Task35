const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const workoutSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Workout title is required'],
      trim: true,
    },
    load: {
      type: Number,
      required: [true, 'Load (in kg) is required'],
      min: [0, 'Load must be a non-negative number'],
    },
    reps: {
      type: Number,
      required: [true, 'Reps count is required'],
      validate: {
        validator: (value) => typeof value === 'number' && !Number.isNaN(value) && value > 0,
        message: 'Reps must be a positive number',
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Workout', workoutSchema);
