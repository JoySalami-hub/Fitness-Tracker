const express = require('express') 
const mongoose = require('mongoose')
const cors = require('cors');
const path = require('path');
const Challenge = require('./models/challengeModel') 
const app = express() 

function logRequest(req, res, next)
{
  console.log(req.body);
  console.log(req.query);
  console.log(req.method);
  next();
}

app.use(logRequest);

app.use(
  cors({
    origin: ['http://127.0.0.1:3000/practice.html', 'http://localhost:3000/MyDBchallenges'],
    methods: ['GET', 'POST'], // Specify the HTTP methods you want to allow
  })
);

app.use(express.json())
app.use(express.static('public'))
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use('/challenges', express.static(path.join(__dirname, 'challenges')));
app.use('/dashboard', express.static(path.join(__dirname, 'dashboard')));
app.use('/mealplans', express.static(path.join(__dirname, 'mealplans')));
app.use('/login', express.static(path.join(__dirname, 'login')));
app.use('/stats', express.static(path.join(__dirname, 'stats')));
app.use('/workouts', express.static(path.join(__dirname, 'workouts')));

 
// app.get('/', (req, res) => {
//   const fullPath = path.join(__dirname, 'challenges.html');
//   res.sendFile(fullPath);
// });

app.get('/', (req, res) => {
  const fullPath = path.join(__dirname, 'pchallenges.html');
  res.sendFile(fullPath);
});

app.get('/challenges', (req, res) => {
  res.sendFile(path.join(__dirname, 'challenges', 'challenges.html'));
});

app.get('/stats', (req, res) => {
  res.sendFile(path.join(__dirname, 'stats', 'stats.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard', 'Dashboard.html'));
});

app.get('/mealplans', (req, res) => {
  res.sendFile(path.join(__dirname, 'mealplans', 'MealPlans.html'));
});

app.get('/workouts', (req, res) => {
  res.sendFile(path.join(__dirname, 'workouts', 'Workout.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'login', 'LoginPage.html'));
});

app.get('/MyDBchallenges', async(req,res) => {
  try{
    const challenge = await Challenge.find({});
    res.status(200).json(challenge)

  }catch(error){
    console.log(error.message);
    res.status(500).json({message: error.message})
  }
})

//to find and redirect to personal challenge page
app.get('/anotherpage', (req, res) => {
  res.sendFile(__dirname + 'pchallenges.html');
});


app.post('/MyDBchallenges', async (req, res) => {
  try {
    const challenge = new Challenge(req.body);
    await challenge.save();
    res.status(200).json(challenge);
  } catch (error) {
    console.error('Error creating challenge:', error);
    res.status(500).json({ message: 'Error occurred while creating the challenge.' });
  }
})


app.delete('/MyDBchallenges/:id', async (req, res) => {
  try {
    await Challenge.findByIdAndDelete(req.params.id);
    res.json({ message: 'Challenge deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
  
mongoose.connect('mongodb+srv://JoySalami:21343606@webprocessingassignment.r0c4oos.mongodb.net/CS353Project?retryWrites=true&w=majority') 
.then(() => { 
  console.log("Pinged your deployment. You successfully connected to MongoDB!"); 
  app.listen(3000,'0.0.0.0', ()=> { 
    console.log(`Server is running on port 3000`) 
  }); 
}).catch((error) => { 
  console.log(error)
}) 