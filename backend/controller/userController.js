const User=require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()
const registerUser=async(req,res)=>{
    try{
        const{name,email,password,age,role}=req.body
        const existinguser=await User.findOne({email})
        
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"Email already exists"
            })
        }
        const hashedpassword=await bcrypt.hash(password,14)
        const data =new User({
            name,email,password:hashedpassword,age,role
        })
        await data.save();
        res.status(200).json({
            success:true,
            message:"Data stored successfully",
            data:data
        })
    }catch(error){
        if(error.name==="ValidationError"){
            return res.status(400).json({
                success:false,
                message:error.message
            })
        }
        if(error.code===11000){
            return res.status(409).json({
                success:false,
                message:"Email exists"
            })
        }
        res.status(500).json({
            success:false,
            message:"Failed to register",
            data:error
        })
    }
}
const loginUser=async(req,res)=>{
    try{
        const{email,password}=req.body
        const user=await User.findOne({email})
        
        
        if(!user){
            return res.status(400).json({
                success:false,
                message:"no user found"
            })
            
        }
        const validpassword=await bcrypt.compare(password,user.password)
        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"password is wrong"
            })
        }
       console.log("JWT_SECRET in controller:", !!process.env.JWT_SECRET);
        const token=jwt.sign({
            id:user._id,
            role:user.role
        },process.env.JWT_SECRET,{
            expiresIn:"1d"
        })
        res.status(200).json({
            success:true,
            message:"Login success",
            token:token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                age:user.age,
                role:user.role
            }
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
const getusers=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"Data fetched",
            data:users
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message,

        })
    }
}
module.exports={registerUser , loginUser, getusers}