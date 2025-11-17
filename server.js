import e from "express";
const app = e()
import { config } from "dotenv";
import mongoose from "mongoose";
import userRoutes from './routes/userRoutes.js'
import commentRoutes from './routes/commentRoutes.js'
import postRoutes from './routes/postRoutes.js'
import cookieParser from "cookie-parser"
import cors from 'cors'


config()
const port = process.env.PORT || 3600;
// add post, delete post, get all post,get one post, update post.


app.use(cors({
    origin:["http://localhost:5173","http://localhost:5174"],
    credentials: true
}))

app.use(e.json())
app.use(e.urlencoded({extended:true}))
app.use(cookieParser())

mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        app.listen(port,()=>{
            console.log('Mongodb connected successfully!')
            console.log(`server is running on port : ${port}`)
        })
    })
    .catch((err)=>console.log("error connecting to mongodb",err))

app.use('/api/user',userRoutes)

app.use('/api/comment', commentRoutes)

app.use('/api/post', postRoutes)

app.use(cookieParser());

