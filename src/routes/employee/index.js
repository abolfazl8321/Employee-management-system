const express=require('express');
const router=express.Router();
const Controller=require('./controller');
const Validator=require('./validator');

router.get('/dashboard',
    Controller.dashboard
);
/*
router.post('/register',
    Validator.registerValidation(),
    Controller.validation,
    Controller.register
)

router.get('/login',
    Controller.loginPage
);

router.post('/login',
    Validator.loginValidation(),
    Controller.validation,
    Controller.login
)
*/

module.exports=router
