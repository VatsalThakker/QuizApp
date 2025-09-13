const mongoose=require('mongoose')

const quizQuestionSchema=new mongoose.Schema({
    
    quizId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Quiz',
        required:true
    },
    question: {
        type: String,
        required: true,
        trim: true
      },
      option1: {
        type: String,
        required: true,
        trim: true
      },
      option2: {
        type: String,
        required: true,
        trim: true
      },
      option3: {
        type: String,
        required: true,
        trim: true
      },
      option4: {
        type: String,
        required: true,
        trim: true
      },
      correctAns: {
        type: String,
        required: true,
        trim: true
      }
})

module.exports=mongoose.model('quizQuestion',quizQuestionSchema)