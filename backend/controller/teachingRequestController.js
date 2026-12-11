const TeachingRequest = require("../models/teachingRequest");
const Skill = require("../models/skill");

// Send a teaching request
const sendTeachingRequest = async (req, res) => {
    try {
        const { skillId, message } = req.body;

        // Find the selected skill
        const skill = await Skill.findById(skillId);

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        // Prevent students from requesting their own skills
        if (skill.userId.toString() === req.user.id.toString()) {
            return res.status(400).json({
                success: false,
                message: "You cannot send a request for your own skill"
            });
        }

        // Check for an existing pending request
        const existingRequest = await TeachingRequest.findOne({
            learnerId: req.user.id,
            teacherId: skill.userId,
            skillId: skillId,
            status: "Pending"
        });

        if (existingRequest) {
            return res.status(400).json({
                success: false,
                message: "You have already sent a request for this skill"
            });
        }

        // Debugging information
        console.log("Learner ID:", req.user.id);
        console.log("Teacher ID:", skill.userId);
        console.log("Skill ID:", skillId);

        // Create the request
        const teachingRequest = await TeachingRequest.create({
            learnerId: req.user.id,
            teacherId: skill.userId,
            skillId: skillId,
            message: message || ""
        });

        res.status(201).json({
            success: true,
            message: "Teaching request sent successfully",
            data: teachingRequest
        });

    } catch (error) {
        console.log("SEND REQUEST ERROR:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get requests received by the logged-in teacher
const getTeachingRequests = async (req, res) => {
    try {
        const requests = await TeachingRequest.find({
            teacherId: req.user.id
        })
            .populate("learnerId", "name email")
            .populate("skillId", "skillName category experienceLevel");

        console.log("Logged-in Teacher ID:", req.user.id);
        console.log("Received Requests:", requests);

        res.status(200).json({
            success: true,
            data: requests
        });

    } catch (error) {
        console.log("GET TEACHING REQUESTS ERROR:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get requests sent by the logged-in learner
const getMyLearningRequests = async (req, res) => {
    try {
        const requests = await TeachingRequest.find({
            learnerId: req.user.id
        })
            .populate("teacherId", "name email")
            .populate("skillId", "skillName category experienceLevel");

        res.status(200).json({
            success: true,
            data: requests
        });

    } catch (error) {
        console.log("GET LEARNING REQUESTS ERROR:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Accept or reject a teaching request
const updateTeachingRequestStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Accepted", "Rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid request status"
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
        console.log("UPDATE REQUEST ERROR:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    sendTeachingRequest,
    getTeachingRequests,
    getMyLearningRequests,
    updateTeachingRequestStatus
};