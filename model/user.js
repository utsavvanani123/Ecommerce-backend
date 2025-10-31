const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        fristname: {
            type: String,
            required: true,
            trim: true,
        },
        lastname: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
            minlength: 6,
        },
        role: {
            type: String,
            enum: ["user", "admin"], // only two roles allowed
            default: "user",
        },
    },
    { timestamps: true } // adds createdAt and updatedAt
);

// Create and export model
module.exports = mongoose.model("User", userSchema);
