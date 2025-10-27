import express from "express"
import cors from "cors"
import dotenv from "dotenv";
import connectDB from "./configs/db.js"
import userRouter from "./routes/auth.js";
import postRouter from "./routes/post.js";

const app = express()
const port=3000

//Middlewares
app.use(express.json())
app.use(cors())

//Mongo connection
dotenv.config();
await connectDB();

//Routes
app.use('/api/auth', userRouter )
app.use('/api/posts', postRouter )


app.listen(port, ()=>{
    console.log(`server listening on ${port}`);
})