const express=require("express")
const router=express.Router()
const{getusersbyId}=require("../controller/userController")
const authmiddleware=require("../middleware/authmiddleware")
const rolemiddleware=require("../middleware/rolemiddleware")

router.get("/getusersbyId",
    authmiddleware,
    rolemiddleware("admin"),
    getusersbyId
)


module.exports=router