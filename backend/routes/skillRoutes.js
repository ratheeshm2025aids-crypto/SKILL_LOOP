const express = require("express");
const router = express.Router();

const {
    addSkill,
    getMySkills,
    deleteSkill
} = require("../controller/skillController");

const authmiddleware = require("../middleware/authmiddleware");

router.post("/addSkill", authmiddleware, addSkill);

router.get("/mySkills", authmiddleware, getMySkills);

router.delete("/deleteSkill/:id", authmiddleware, deleteSkill);

module.exports = router;