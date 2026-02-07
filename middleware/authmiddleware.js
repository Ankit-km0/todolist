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
export const checkuser=  (req,resp,next)=>{
    const token=req.cookies.jwt;

    if(token){
        jwt.verify(token,'why would you come', async (err,decodedToken)=>{

            if(err){
                console.log(err.message)
                resp.locals.user=null;

                resp.redirect("/login");
            }else{
                console.log(decodedToken);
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
