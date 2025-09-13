const express=require('express')
const router=express.Router()
const userController=require('../controller/userController')

router.post('/addUser',userController.createUser);
router.get('/listUsers',userController.getUsers);
router.put('/updateUser/:id',userController.updateUser);
router.delete('/deleteUser/:id',userController.deleteUser);

module.exports=router;