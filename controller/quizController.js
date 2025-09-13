const { error } = require('console')
const Quiz=require('../model/quizModel')

exports.addQuiz= async (req,res)=>{
    console.log("add quiz called")
    try {
        const { title, description, active } = req.body
        if (!title || title.trim() === "") {
            return res.status(400).json({ message: "title is required" })
        }
        if (!description || description.trim() === "") {
            return res.status(400).json({ message: "title is required" })
        }
        const quizDetails = await Quiz.create({ title: title, description: description, active: active })
        res.status(201).json({ quizDetails })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
};

exports.updateQuiz=async (req,res)=>{
    try {
        const quizDetails = await Quiz.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        if (!quizDetails) {
            res.status(404).json({ message: "quiz not found" })
        }
        res.status(200).json({ message: "quiz Updated Successfully", data: quizDetails })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.deleteQuiz=async (req,res)=>{
    try {
        const quizDetails = await Quiz.findByIdAndDelete(req.params.id)
        if (!quizDetails) {
            res.status(404).json({ message: "quiz not found" })
        }
        res.status(200).json({ message: "quiz Deleted Successfully", data: quizDetails })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.listAllQuiz=async (req,res)=>{
    try {
        console.log("List All Quiz Called......#####");
        const quizzes = await Quiz.find();
        res.json(quizzes);  
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
}

exports.listAllActiveQuiz=async (req,res)=>{
    try{
    const quizs= await Quiz.find({active:true});
    res.json(quizs)
    } catch(err){
        res.status(500).json({error :err.message})
    }    
}