const express = require('express') 
const mongoose = require('mongoose')
const cors = require('cors');
const path = require('path');
const Challenge = require('./models/challengeModel') 
const app = express() 

app.use(
  cors({
    origin: ['http://127.0.0.1:3000/practice.html', 'http://localhost:3000/MyDBchallenges'],
    methods: ['GET', 'POST'], // Specify the HTTP methods you want to allow
  })
);
app.use(express.json())
 
app.get('/', (req, res) => {
  const fullPath = path.join(__dirname, 'practice.html');
  res.sendFile(fullPath);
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

app.get('/MyDBchallenges/:id', async(req,res) => {
  try{
    const{id} = req.params;
    const challenge = await Challenge.findById(id);
    res.status(200).json(challenge)

  }catch(error){
    console.log(error.message);
    res.status(500).json({message: error.message})
  }
})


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
  
mongoose.connect('mongodb+srv://JoySalami:21343606@webprocessingassignment.r0c4oos.mongodb.net/CS353Project?retryWrites=true&w=majority') 
.then(() => { 
  console.log("Pinged your deployment. You successfully connected to MongoDB!"); 
  app.listen(3000, ()=> { 
    console.log(`Server is running on port 3000`) 
  }); 
}).catch((error) => { 
  console.log(error) 
}) 