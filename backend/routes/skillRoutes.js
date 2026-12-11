const express = require("express");
const router = express.Router();

const {
    addSkill,
    getMySkills,
    getAllSkills,
    deleteSkill
} = require("../controller/skillController");

const authmiddleware = require("../middleware/authmiddleware");

// Add a skill
router.post("/addSkill", authmiddleware, addSkill);

// Get logged-in user's skills
router.get("/mySkills", authmiddleware, getMySkills);

// Get all other students' skills
router.get("/allSkills", authmiddleware, getAllSkills);

// Delete a skill
router.delete("/deleteSkill/:id", authmiddleware, deleteSkill);

module.exports = router;