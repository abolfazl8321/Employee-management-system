const express=require('express');
const router=express.Router();
const authRouter=require('./auth/index');
const employeeRouter=require('./employee/index');
const { isLoggined,isAdmin } = require('../middelware/auth');

router.use('/auth',authRouter);
router.use('/employee',isLoggined,employeeRouter);


module.exports=router;