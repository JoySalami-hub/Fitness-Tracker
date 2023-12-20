const mongoose = require('mongoose');

const goalSchema = mongoose.Schema(
    {
        newGoal: {
            type: String,
            required: true,
        },

        steps: {
            type: String,
        },

        weight: {
            type: String,
        },

        distance: {
            type: String,
        },

        heartRate: {
            type: String,
        },

        calorieIntake: {
            type: String,
        },

        sleep: {
            type: String,
        },

        exercise: {
            type: String,
        },

        workout: {
            type: String,
        },
    });

const Goal = mongoose.model('Goal', goalSchema);
module.exports = Goal;
