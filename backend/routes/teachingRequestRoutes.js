const express = require("express");
const router = express.Router();

const {
    sendTeachingRequest,
    getTeachingRequests,
    getMyLearningRequests,
    updateTeachingRequestStatus
} = require("../controller/teachingRequestController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

// Learner sends a request
router.post(
    "/send",
    authmiddleware,
    authorizedrole("Learner", "Both"),
    sendTeachingRequest
);

// Teacher views received requests
router.get(
    "/myRequests",
    authmiddleware,
    authorizedrole("Teacher", "Both"),
    getTeachingRequests
);

// Learner views requests they have sent
router.get(
    "/myLearningRequests",
    authmiddleware,
    authorizedrole("Learner", "Both"),
    getMyLearningRequests
);

// Teacher accepts or rejects a request
router.patch(
    "/updateStatus/:id",
    authmiddleware,
    authorizedrole("Teacher", "Both"),
    updateTeachingRequestStatus
);

module.exports = router;