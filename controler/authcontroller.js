import User from '../models/user.js'
import cookieParser from "cookie-parser"
import jwt from 'jsonwebtoken'
//handle error
const handleError=(err)=>{
    let errors={ email: '',password:''}
   
    if(err.message==="incorrect email"){
        errors.email="This email is not reistered"
    }
    if(err.message==="incorrect password"){
        errors.password="this  password is incorrect"
    }
    console.log(err.message,err.code)

    if(err.message.includes("user validation failed")){
        Object.values(err.errors).forEach(({properties} )=>{
            errors[properties.path]=properties.message;
        })
    }

    if(err.code==11000){
        errors.email='that email is already registered';
    }
     return errors; 
}

const maxAge= 3*60*60*24;
const createtoken= (id) =>{
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn: maxAge
    });
}

export const signup_get=(req,resp)=>{
    resp.render('singup') 
}
export const signup_post= async(req,resp)=>{
    const {email ,password}=req.body
    try{
        const user= await User.create({email,password})
        const token=createtoken(user._id);
        resp.cookie('jwt',token,{
            httpOnly:true,
            maxAge:maxAge*1000
        })
        resp.status(201).json({user:user._id});
    }catch(err){
        const error=handleError(err);
        resp.status(400).send(error);
    }
}

export const login_get=(req,resp)=>{
    resp.render('login')
}

export const login_post=async (req,resp)=>{
    const {email ,password}=req.body
    try{
        const user= await User.login({email,password})
        const token=createtoken(user._id);
        resp.cookie('jwt',token,{
            httpOnly:true,
            maxAge:maxAge*1000
        })
        resp.status(201).json({user:user._id})
    }catch(err){
        const error=handleError(err)
        resp.status(400).json(error);
    }
}

export const logout_get=(req,resp)=>{
    resp.cookie('jwt','',{maxAge: 1 });
    resp.redirect("/")
}
