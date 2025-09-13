const error=require('console')
const quizQuestion=require('../model/quizQuestionModel')

exports.addQuizQuestion=async (req,res)=>{
    console.log('add Quiz Question Called')
    try {
        const { quizId, question, option1, option2, option3, option4, correctAns } = req.body
        if (!quizId || quizId.trim() === "") {
            return res.status(400).json({ message: "quizId is required" })
        }
        if (!question || question.trim() === "") {
            return res.status(400).json({ message: "question is required" })
        }
        if (!option1 || option1.trim() === "") {
            return res.status(400).json({ message: "option1 is required" })
        }
        if (!option2 || option2.trim() === "") {
            return res.status(400).json({ message: "option2 is required" })
        }
        if (!option3 || option3.trim() === "") {
            return res.status(400).json({ message: "option3 is required" })
        }
        if (!option4 || option4.trim() === "") {
            return res.status(400).json({ message: "option4 is required" })
        }
        if (!correctAns || correctAns.trim() === "") {
            return res.status(400).json({ message: "correctAns is required" })
        }
        const questionDetails = await quizQuestion.create({ quizId: quizId, question: question, option1: option1, option2: option2, option3: option3, option4: option4, correctAns: correctAns })
        res.status(201).json({ questionDetails })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.removeQuizQuestion=async(req,res)=>{
    try {
        const questionDetails = await quizQuestion.findByIdAndDelete(req.params.id)
        if (!questionDetails) {
            res.status(404).json({ message: "question not found" })
        }
        res.status(200).json({ message: "question Deleted Successfully", data: question })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.updateQuizQuestion=async(req,res)=>{
    try {
        const questionDetails = await quizQuestion.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        if (!questionDetails) {
            res.status(404).json({ message: "question not found" })
        }
        res.status(200).json({ message: "question Updated Successfully", data: questionDetails })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.listAllQuizQuestionById=async(req,res)=>{
    console.log('list all quiz question called')
    try {
        const quizIdd = await quizQuestion.find({quizId : req.params.quizId})
        console.log(req.params.quizId)
        console.log(quizIdd)
        if (!quizIdd) {
           res.status(404).json({ message: "question not found" })
        }
        res.status(200).json({data: quizIdd })
   
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}