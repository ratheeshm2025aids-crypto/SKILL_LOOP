const express=require("express")
const router=express.Router()
const{getusersbyId, updateduserprofile}=require("../controller/userController")
const authmiddleware=require("../middleware/authmiddleware")
const rolemiddleware=require("../middleware/rolemiddleware")
const authorizedrole=require("../middleware/rolemiddleware")

router.get("/getusersbyId",
    authmiddleware,
    rolemiddleware("admin"),
    getusersbyId
)
router.patch("/updateduser",
    authmiddleware,
    updateduserprofile)

module.exports=router