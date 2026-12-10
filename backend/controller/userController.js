  const User = require("../models/user")

const { PutObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const s3 = require("../config/s3");

const { GetObjectCommand } = require("@aws-sdk/client-s3");

const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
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
const getMyProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const updateduserprofile = async (req, res, next) => {
    try {
        const {
            name,
            email,
            age,
            department,
            yearOfStudy,
            aboutMe
        } = req.body;

        const update = {};

        if (name !== undefined) update.name = name;
        if (email !== undefined) update.email = email;
        if (age !== undefined) update.age = age;
        if (department !== undefined) update.department = department;
        if (yearOfStudy !== undefined) update.yearOfStudy = yearOfStudy;
        if (aboutMe !== undefined) update.aboutMe = aboutMe;

        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for Update"
            });
        }

        const updateduser = await User.findByIdAndUpdate(
            req.user.id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updateduser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: updateduser
        });

    } catch (error) {
        next(error);
    }
};

const uploadProfilePhoto=async(req,res,next)=>{
    try{
        if(!req.file){
            return res.status(400).json({
                success:false,
                message:"Please upload an image"
            })
        }
        const fileExtension=req.file.mimetype.split("/")[1]
        const fileName=`profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

        const command=new PutObjectCommand({
            Bucket:process.env.AWS_S3_BUCKET_NAME,
            Key:fileName,
            Body:req.file.buffer,
            ContentType:req.file.mimetype
        });
        await s3.send(command);
        const updatedUser=await User.findByIdAndUpdate(
            req.user.id,{
           profilePhotoKey:fileName
        },{
            new:true
        })

        if(!updatedUser){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })}
               return res.status(200).json({
                success:true,
                message:"Profile Photo uploaded successfully",
                imageKey:fileName
            })
        }catch(error){
            console.error("Profile photo upload error",error)
            next(error)
        }
    
}
const getProfilePhoto=async(req,res)=>{
    try{
        const user=await User.findById(req.user.id)
        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }
        if(!user.profilePhotoKey){
            return res.status(404).json({
                success:false,
                messaage:"Profile photo not found"
            })
        }
        const command =new GetObjectCommand({
            Bucket:process.env.AWS_S3_BUCKET_NAME,
            Key:user.profilePhotoKey        })
            const imageUrl=await getSignedUrl(s3,command,{
                expiresIn:3600
            })
         return res.status(200).json({
            success:true,
            message:"Profile Photo retrived successfully",
            imageUrl
         })
    }catch(error){
        console.log("Profile photo retrival error:",error)
        return res.status(500).json({
            success:fale,
            message:"Failed to retrive profile photo"
        })
    }
}
module.exports = {
    getusersbyId,
    getMyProfile,
    updateduserprofile,
    uploadProfilePhoto,
    getProfilePhoto
};