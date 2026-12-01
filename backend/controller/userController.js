const User=require("../models/user")
const registerUser=async(req,res)=>{
    try{
        const{name,email,password,age,role}=req.body
        const data =new User({
            name,email,password,age,role
        })
        await data.save();
        res.status(200).json({
            success:true,
            message:"Data stored successfully",
            data:data
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Failed to register",
            data:error
        })
    }
}
const loginUser=async(req,res)=>{
    try{
        const{email,passsword}=req.body
        const user=await User.findOne({email})
        if(!user){
            return res.status(400).json({
                success:true,
                message:"no user found"
            })
        }
        if(user.password!==password){
            return res.status(400).josn({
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
                password:user.password,
                age:user.age
            }
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error
        })
    }
}
module.exports={registerUser , loginUser}