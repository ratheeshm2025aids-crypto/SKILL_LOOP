const User=require("../models/user")
const bcrypt=require("bcrypt")
const registerUser=async(req,res)=>{
    try{
        const{name,email,password,age,role}=req.body
        const existinguser=await User.findOne({email})
        const hashedpassword=await bcrypt.hash(password,14)
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"Email already exists"
            })
        }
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
        if(error.name==="validationError"){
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
        const validpassword=await bcrypt.compare(password,user.password)
        
        if(!user){
            return res.status(400).json({
                success:false,
                message:"no user found"
            })
        }
        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"password is wrong"
            })
        }
        res.status(200).json({
            success:true,
            message:"Login success",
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
            message:error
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