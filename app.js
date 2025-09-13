const express=require('express')
const mongoose=require('mongoose')
const app=express();

app.use(express.json());
// const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://myuser:4qPza9FNSBnM4KNr@quizapp.0bshciq.mongodb.net/?retryWrites=true&w=majority&appName=quizapp")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB connection error:", err));

module.exports = mongoose;



const userRoutes=require('./routes/userRoutes')
const quizRoutes=require('./routes/quizRoutes')
const quizQuestionRoutes=require('./routes/quizquestionRoutes')

app.use(userRoutes)
app.use(quizRoutes)
app.use(quizQuestionRoutes)

app.listen(4090,()=>{
    console.log(`server PORT http://localhost:${4090}`)
    console.log('server started')
})