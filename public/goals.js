// Importing required libraries and modules
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const Goal = require('../models/goalsModel'); // Importing the Goal model from the model folder
const app = express();

// Middleware for logging requests: body, queey parameters & HTTp method
function logRequest(req, res, next) {   
  console.log('Request Body:', req.body);
  console.log('Query Parameters:', req.query);
  console.log('HTTP Method:', req.method);
  next(); // Moving on to the next middleware or route handler
}

app.use(logRequest); // Applying the logRequest middleware

// CORS middleware to allow requests from specific origins and methods
app.use(
  cors({
    origin: ['http://127.0.0.1:3000/goals.html', 'http://localhost:3000/MyDBgoals'],
    methods: ['GET', 'POST'], // Specifying the HTTP methods allowed
  })
);

app.use(express.json()); // Parsing incoming JSON requests
app.use(express.static('public')); // Serving static files from the 'public' directory

// Saving a new goal to the database
app.post('/MyDBgoals', async (req, res) => {
    try {
      // Creating a new goal instance from the request body
      const goal = new Goal(req.body);
      // Saving the new goal to the database
      await goal.save();
      res.status(200).json(goal); // Sending the saved goal as a JSON response
    } catch (error) {
      console.error('Error creating goal:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  });

// Retrieving goals from the database  SHOULD CREATE A DATABASE!!!
app.get('/MyDBgoals', async (req, res) => {
  try {
    // Fetching all goals from the database
    const goals = await Goal.find({});
    res.status(200).json(goals); // Sending the goals as a JSON response
  } catch (error) {
    console.log('Error fetching goals:', error.message);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// Update a goal in the database
app.put('/MyDBgoals/:id', async (req, res) => {
    try {
      const goalId = req.params.id;
      const updatedGoalData = req.body;
  
      // Find the goal by ID and update its data
      const updatedGoal = await Goal.findByIdAndUpdate(goalId, updatedGoalData, { new: true });
  
      if (!updatedGoal) {
        // If goal with the specified ID is not found
        return res.status(404).json({ message: 'Goal not found' });
      }
  
      res.status(200).json(updatedGoal); // Sending the updated goal as a JSON response
    } catch (error) {
      console.error('Error updating goal:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  });

//Connecting to MongoDB
mongoose.connect('mongodb+srv://JoySalami:21343606@webprocessingassignment.r0c4oos.mongodb.net/CS353Project?retryWrites=true&w=majority') // Replace with your MongoDB connection URI
  .then(() => {
    console.log('Connected to MongoDB!');
    // Starting the server once connected to MongoDB
    app.listen(3000, '0.0.0.0', () => {
      console.log('Server is running on port 3000');
    });
  })
  .catch((error) => {
    console.log('Error connecting to MongoDB:', error);
  });


  //MORE WORK & EDITS TO BE DONE... 