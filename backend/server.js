const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express=require("express")
const cors=require("cors")
const authRoutes=require("./routes/authRoutes")
const userRoutes=require("./routes/userRoutes")
const skillRoutes = require("./routes/skillRoutes");
const errormiddleware=require("./middleware/errorhandlingmiddleware")
const teachingRequestRoutes = require("./routes/teachingRequestRoutes");
const limiter=require("./middleware/ratelimitmiddleware")
const dotenv=require("dotenv")
dotenv.config()


const app=express()

const allowedOrigins=["http://localhost:5173","https://skill-loop-msnd.vercel.app"]
const corsOptions={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedOrigins.includes(origin)){
            callback(null,true)
        }else{
            callback(new Error("Not allowed by cors"))
        }
    },
    methods:["GET","POST","PUT","PATCH","DELETE"],
    allowedHeaders:["Content-Type","Authorization"]
}

app.use(cors(corsOptions));
app.use(express.json());
app.use(limiter)
app.use("/api/auth",limiter,authRoutes)
app.use("/api/users",limiter,userRoutes)
app.use("/api/skills", skillRoutes);
app.use("/api/teachingRequests", teachingRequestRoutes);

const connectDB=require("./config/db")

connectDB()


app.get("/api/get",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Success"
    })
})
app.use(errormiddleware)
app.listen(5000,()=>{
    console.log("Server is running on port 5000")
})