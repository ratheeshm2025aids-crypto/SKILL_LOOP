const express = require("express");
const router = express.Router();

const {
    sendTeachingRequest,
    getTeachingRequests,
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

// Teacher accepts or rejects a request
router.patch(
    "/updateStatus/:id",
    authmiddleware,
    authorizedrole("Teacher", "Both"),
    updateTeachingRequestStatus
);

module.exports = router;