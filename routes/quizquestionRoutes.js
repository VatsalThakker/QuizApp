const express=require('express')
const router=express.Router()
const quizQuestionController=require('../controller/quizQuestionController')

router.post('/addquizquestion',quizQuestionController.addQuizQuestion)
router.get('/listquizquestion/:quizId/questions',quizQuestionController.listAllQuizQuestionById)
router.put('/updatequizquestion/:id',quizQuestionController.updateQuizQuestion)
router.delete('/removequizquestion',quizQuestionController.removeQuizQuestion)

module.exports=router;


// /listquizquestion/:quizId/questions

// 68bc3f24f92a2256eda32633