const express=require("express")
const router=express.Router()
const{registerUser, loginUser ,getusers}=require("../controller/userController")
const authmiddleware=require("../middleware/authmiddleware")
const rolemiddleware=require("../middleware/rolemiddleware")

router.get("/getusers",
    authmiddleware,
    rolemiddleware("admin"),
    getusers
)
router.post("/register",registerUser)
router.post("/login",loginUser)

module.exports=router