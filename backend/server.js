const express=require("express")
const cors=require("cors")
const dotenv=require("dotenv")
dotenv.config()


const app=express()
app.use(cors());
app.use(express.json());

const userRoutes=require("./routes/userRoutes")
const connectDB=require("./config/db")

connectDB()
app.use("/api/users", userRoutes);
app.get("/api/get",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Success"
    })
})

app.listen(5000,()=>{
    console.log("Server is running on port 5000")
})