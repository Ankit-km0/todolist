import jwt from 'jsonwebtoken'

const requireauth=(req,resp,next)=>{
    const token=req.cookies.jwt;

    if(token){
        jwt.verify(token,'why would you come',(err,decodedToken)=>{

            if(err){
                console.log(err.message)
                resp.redirect("/login");
            }else{
                console.log(decodedToken);
                next();

            }
        })

    }else{
        resp.redirect("/login");
    }
}

export default requireauth;