import express from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import User from '../models/user.js'

const userRouter = express.Router();

userRouter.post('/signup', async (req,res)=>{
    const {username, password}=req.body
    const hashed = await bcrypt.hash(password, 5)

    const user = await User.create({
        username:username,
        password:hashed
    })
    await user.save();
    res.json({
        message:'User created successfully'
    })
})

userRouter.post('/signin', async (req,res)=>{
    const {username, password}=req.body

    const user = await User.findOne({username})
    if(!user) return res.status(403).json({message:'User not found'})

    const valid = await bcrypt.compare(password,user.password)
    if(!valid) return res.status(403).json({message:'Invalid password'})
    
    const token = jwt.sign({id:user._id}, process.env.JWT_USER_SECRET)

    res.json({token})
})

export default userRouter
