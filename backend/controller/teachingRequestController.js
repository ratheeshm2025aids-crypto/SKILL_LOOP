const TeachingRequest = require("../models/teachingRequest");
const Skill = require("../models/skill");

// 1. Learner sends a teaching request
const sendTeachingRequest = async (req, res) => {
    try {
        const { skillId, message } = req.body;

        if (!skillId) {
            return res.status(400).json({
                success: false,
                message: "Skill ID is required"
            });
        }

        const skill = await Skill.findById(skillId);

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        // Prevent a teacher from requesting their own skill
        if (skill.userId.toString() === req.user.id) {
            return res.status(400).json({
                success: false,
                message: "You cannot request your own skill"
            });
        }

        // Check for an existing pending request
        const existingRequest = await TeachingRequest.findOne({
            learnerId: req.user.id,
            skillId: skillId,
            status: "Pending"
        });

        if (existingRequest) {
            return res.status(409).json({
                success: false,
                message: "You have already requested this skill"
            });
        }

        const newRequest = await TeachingRequest.create({
            learnerId: req.user.id,
            teacherId: skill.userId,
            skillId: skillId,
            message: message || ""
        });

        res.status(201).json({
            success: true,
            message: "Teaching request sent successfully",
            data: newRequest
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. Teacher views received requests
const getTeachingRequests = async (req, res) => {
    try {
        const requests = await TeachingRequest.find({
            teacherId: req.user.id
        })
        .populate("learnerId", "name email")
        .populate("skillId", "skillName category experienceLevel");

        res.status(200).json({
            success: true,
            data: requests
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. Teacher accepts or rejects a request
const updateTeachingRequestStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Accepted", "Rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Status must be Accepted or Rejected"
            });
        }

        const request = await TeachingRequest.findOne({
            _id: req.params.id,
            teacherId: req.user.id
        });

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Teaching request not found"
            });
        }

        if (request.status !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "This request has already been processed"
            });
        }

        request.status = status;
        await request.save();

        res.status(200).json({
            success: true,
            message: `Request ${status.toLowerCase()} successfully`,
            data: request
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    sendTeachingRequest,
    getTeachingRequests,
    updateTeachingRequestStatus
};