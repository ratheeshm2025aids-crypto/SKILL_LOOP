const mongoose=require("mongoose")
const userSchema=new mongoose.Schema({
    name:{type:String,
        required:true,
        minlength:[3,"Name must be more than 3 Char"]
    },
    email:{type:String,
        required:true,
        lowercase:true,
        trim:true
    },
    password:{type:String,
        required:true,
        minlength:[8,"Password must have 8 char"]

    },
    age:{type:Number,
        required:true
    },
    role:{type:String,
        required:true
    },
    profilePhotoKey: {
        type: String,
        default: null
    },
    department: {
    type: String,
    default: ""
},
yearOfStudy: {
    type: Number,
    default: null
},
aboutMe: {
    type: String,
    default: ""
}
})
module.exports=mongoose.model("User",userSchema)