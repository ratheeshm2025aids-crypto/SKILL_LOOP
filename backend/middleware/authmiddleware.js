const jwt=require("jsonwebtoken")
const User=require("../models/user")
const authmiddleware=async(req,res,next)=>{
    try{
        const authheader=req.headers.authorization;
        if(!authheader||!authheader.startsWith("Bearer")){
            return res.status(401).json({
                success:false,
                message:"Access denied"
            })
        }
        const token=authheader.split(" ")[1]
        const decoded=jwt.verify(token,
            process.env.JWT_SECRET
        )
        const user=await User.findById(decoded.id).select("_id role")
        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }
        req.user={
            id:user._id,
            role:user.role
        }
        next();
    }catch(error){
        return res.status(401).json({
            success:false,
            message:"Invalid or expired token"
        })
    }
}
module.exports=authmiddleware