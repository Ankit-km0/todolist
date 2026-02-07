import express from 'express'
import * as authcontroller from '../controler/authcontroller.js'
const router=express();
// router.use(express.json())

router.get('/signup',authcontroller.signup_get)
router.post('/signup',authcontroller.signup_post)
router.get('/login',authcontroller.login_get)
router.post('/login',authcontroller.login_post)
router.get('/logout',authcontroller.logout_get)



export default router;