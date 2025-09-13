const mongoose=require('mongoose')

const quizSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true

    },
    description: {
        type: String,
        required: true
      },
      createdAt: {
        type: Date,
        default: Date.now
      },
      active: {
        type: Boolean,
        default: true
      },
})

module.exports=mongoose.model('Quiz',quizSchema)
