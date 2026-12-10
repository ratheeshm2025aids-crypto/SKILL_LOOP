const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    skillName: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    experienceLevel: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    teachingMode: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Skill", skillSchema);