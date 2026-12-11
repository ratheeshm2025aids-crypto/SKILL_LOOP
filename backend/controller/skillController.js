const Skill = require("../models/skill");

// 1. Add a new skill
const addSkill = async (req, res) => {
    try {
        const { skillName, category, experienceLevel, description, teachingMode } = req.body;

        const skill = await Skill.create({
            userId: req.user.id,
            skillName,
            category,
            experienceLevel,
            description,
            teachingMode
        });

        res.status(201).json({
            success: true,
            message: "Skill added successfully",
            skill
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. Get logged-in user's skills
const getMySkills = async (req, res) => {
    try {
        const skills = await Skill.find({
            userId: req.user.id
        });

        res.status(200).json({
            success: true,
            skills
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. Get all available skills for Find Teachers
const getAllSkills = async (req, res) => {
    try {
        const skills = await Skill.find({
            userId: { $ne: req.user.id }
        })
        .populate("userId", "name email");

        res.status(200).json({
            success: true,
            data: skills
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. Delete a skill
const deleteSkill = async (req, res) => {
    try {
        const skill = await Skill.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Skill deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addSkill,
    getMySkills,
    getAllSkills,
    deleteSkill
};