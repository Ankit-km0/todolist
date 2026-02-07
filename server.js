import express from "express"
import path from "path"
import { MongoClient, ObjectId } from "mongodb"
import router from './routes/authrout.js'
import mongoose from "mongoose"
import cookieParser from "cookie-parser"
import jwt from 'jsonwebtoken'
import requireauth from './middleware/authmiddleware.js'

const app=express()

const publicpath=path.resolve('public')
app.set('view engine','ejs')
app.use(express.static(publicpath))
// const dbname="TODO"
const dburl="mongodb://localhost:27017/TODO"
// const client=new MongoClient(url)
app.use(express.json());
app.use(cookieParser())
app.use(express.urlencoded({extended:true}));
app.use(checkuser);
app.use(router)

// const studentschema=mongoose.Schema({
//     email:text,
//     password:text
// })
// const studentmodule= mongoose.model('users',studentschema)

mongoose.connect(dburl).then((result)=>{
    console.log('Mongoose connected to DB');
      const db = mongoose.connection.db;

    app.get("/add-list",requireauth,(req,resp)=>{
    resp.render('add-list')
    });

    app.post('/add-user-list', requireauth, async (req, resp) => {
    try {
        const collection = db.collection('list');
        // 1. Get the token
        const token = req.cookies.jwt;
        // 2. Unlock the token to get the User ID
        const decoded = jwt.verify(token, 'why would you come');
        // 3. Create the task with the user_id attached
        const taskData = {
            tasktitle: req.body.tasktitle,
            Discription: req.body.Discription, // Keeping your spelling
            user_id: decoded.id
        };
        // 4. Save to database
        await collection.insertOne(taskData);
        resp.redirect('list');
    } catch (err) {
        console.log(err);
        resp.status(400).send("Error adding task");
    }
});

    app.get("/",requireauth,(req,resp)=>{
        resp.render('list')
    })

    app.get("/update/:id",async(req,resp)=>{
        const collection=db.collection('list')
        const userdata=await collection.findOne({_id:new ObjectId(req.params.id)})

        resp.render('update',{userdata})
    })

    app.post("/update/:id",async (req,resp)=>{
        const collection=db.collection('list')
        const result=await collection.updateOne(
            {_id: new ObjectId(req.params.id)},
            {$set:{
                tasktitle:req.body.tasktitle,
                Discription:req.body.Discription
            } }
        )
        resp.redirect('/list')
    })
    app.get("/delete/:id",async(req,resp)=>{
        const collection=db.collection('list')
        const result=await collection.deleteOne({_id:new ObjectId(req.params.id)})
    
        if(result){
           console.log("working")
        }else{
            console.log("data not found in data base")
        }
        resp.redirect('/list')
    })
    app.get("/list", requireauth, async (req, resp) => {
    try {
        const collection = db.collection('list');

        // 1. Get the token from the cookie
        const token = req.cookies.jwt;

        // 2. Decode it to find out who is logged in
        const decoded = jwt.verify(token, 'why would you come');

        // 3. Find ONLY tasks that match this user_id
        const datalist = await collection.find({ user_id: decoded.id }).toArray(); 

        resp.render('list', { datalist });
    } catch (err) {
        console.log(err);
        resp.redirect('/'); // Redirect to login if something is wrong
    }
});


    app.get ('/set-cookie',(req,resp)=>{
        resp.cookie('set',true,{maxAge: 1000*60*60*24})
        

        resp.send("you got the cookie")
    })

    
    app.listen(3200, () => {
        console.log('Server is running on port 3200');
    });
}).catch((err)=>{console.log(err)});
