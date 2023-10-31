const express = require('express') 
const mongoose = require('mongoose') 

//const Student = require('./models/studentModels') 
//const Tutor = require('./models/tutorsModels') 
//const Tutorial = require('./models/tutorialsModels') 

const app = express() 

mongoose.connect('mongodb+srv://JoySalami:21343606@webprocessingassignment.r0c4oos.mongodb.net/CS353Project?retryWrites=true&w=majority') 
.then(() => { 
  console.log("Pinged your deployment. You successfully connected to MongoDB!"); 
  app.listen(3000, ()=> { 
    console.log(`Server is running on port 3000`) 
  }); 
}).catch((error) => { 
  console.log(error) 
}) 