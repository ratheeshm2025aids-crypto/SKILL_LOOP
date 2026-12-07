const User=require("../models/user")
const getusersbyId=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"Data fetched.",
            data:users
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message

        })
    }
}

const updateduserprofile=async(req,res,next)=>{
    try{
        const{name,email,age}=req.body
        const update={}
        if(name!==undefined) update.name=name 
        if(email!==undefined) update.email=email
        if(age!==undefined) update.age=age

        if(Object.keys(update).length===0){
            return res.status(400).json({
                success:false,
                message:"No valid fields provided for Update"
            })
        }
        const updateduser=await User.findByIdAndUpdate(
            req.user.id,
            update,{
                new:true,
                runValidators:true
            }
        ).select("-password")
        if(!updateduser){
            return res.status(404).json({
                success:false,
                message:"No user id found"
            })
        }
        res.status(200).json({
            success:true,
            message:"Data updated",
            data:updateduser
        })
}catch(error){
    next(error)
}
}
module.exports={getusersbyId,updateduserprofile}