const express=require('express')
const router=express.Router()
const quizController=require('../controller/quizController')

router.post('/addquiz',quizController.addQuiz);
router.get('/listallquiz',quizController.listAllQuiz);
router.put('/updatequiz/:id',quizController.updateQuiz);
router.delete('/deletequiz/:id',quizController.deleteQuiz);
router.get('/activequiz',quizController.listAllActiveQuiz);

module.exports=router;

