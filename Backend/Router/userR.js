const express=require("express")
const R_route=express.Router()
const jwt=require("jsonwebtoken")
const bcrypt=require("bcryptjs")
const User = require("../modal/userM")

R_route.post("/signup",async(req,res)=>{
    const {username,password,email}=req.body

    const hashpassword= await bcrypt.hash(password,10)
    const data=await User.create({
        username,email,password:hashpassword
    })
    res.json(data)
})

R_route.post("/login",async(req,res)=>{
    const {email,password}=req.body

    const data=await User.findOne({email})
    if(!data){
        return res.json({message:"email not found"})
    }
    const match= await bcrypt.compare(password,data.password)
    if(!match){
        return res.json({message:"password not match"})
    }
    const token=jwt.sign({id:data._id},"SECRETKEY")
    res.json({token,data})
})
module.exports=R_route