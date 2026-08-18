const mongoose = require("mongoose");

const inspectionSchema = new mongoose.Schema(
    {
        station: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Station",
            required: true
        },

        partId: {
            type: String,
            required: true,
            trim: true
        },

        result: {
            type: String,
            enum: ["PASS", "FAIL"],
            required: true
        },

        confidence: {
            type: Number,
            min: 0,
            max: 100
        },

        reason: {
            type: String,
            trim: true
        },

        imagePath: {
            type: String
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Inspection",
    inspectionSchema
);