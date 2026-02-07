import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";

const userSchema= new mongoose.Schema({
    email:{
        type:String,
        required:[true,'please enter an email'],
        unique:true,
        lowercase: true,
        validate : [validator.isEmail,'please enter a valid email ']
    },
    password:{
        type:String,
        required:[true,'please enter a password'],
        minlength:[6,'minimum password length is 6']
    },
});

userSchema.pre('save',async function (next){
    const salt= await  bcrypt.genSalt();
    this.password= await bcrypt.hash(this.password,salt);
});


// static method to login user

userSchema.statics.login=async function({email,password}) {
    const user=await this.findOne({email})

    if (user){
        const auth=await bcrypt.compare(password,user.password)
        // console.log("true")
        if(auth){
            return user;
        }
        throw Error("incorrect password");
    }throw Error("incorrect email")
}
 
const User=mongoose.model('user',userSchema)

export default User;