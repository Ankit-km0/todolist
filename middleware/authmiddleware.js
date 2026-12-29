import jwt from 'jsonwebtoken'
import User from '../models/user.js'

const requireauth=(req,resp,next)=>{
    const token=req.cookies.jwt;

    if(token){
        jwt.verify(token,process.env.JWT_SECRET,(err,decodedToken)=>{

            if(err){
                console.log(err.message)
                resp.redirect("/login");
            }else{
                req.userId=decodedToken.id;
                next();

            }
        })

    }else{
        resp.redirect("/login");
    }
}
export const checkuser=  (req,resp,next)=>{
    const token=req.cookies.jwt;

    if(token){
        jwt.verify(token,process.env.JWT_SECRET, async (err,decodedToken)=>{

            if(err){
                console.log(err.message)
                resp.locals.user=null;

                resp.clearCookie('jwt');
                next();
            }else{
                let user= await User.findById(decodedToken.id)
                resp.locals.user=user;
                next();
            }
        })
    }else{
        resp.locals.user=null;
        next();
     }


}

export default requireauth;
