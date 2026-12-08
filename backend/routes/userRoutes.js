const express=require("express")
const router=express.Router()
const{getusersbyId, updateduserprofile,uploadProfilePhoto,getProfilePhoto}=require("../controller/userController")
const authmiddleware=require("../middleware/authmiddleware")
const rolemiddleware=require("../middleware/rolemiddleware")
const authorizedrole=require("../middleware/rolemiddleware")
const upload=require("../middleware/uploadmiddleware")

router.get("/getusersbyId",
    authmiddleware,
    rolemiddleware("admin"),
    getusersbyId
)
router.patch("/updateduser",
    authmiddleware,
    updateduserprofile)

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);


router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);

module.exports=router