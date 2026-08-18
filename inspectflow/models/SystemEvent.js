const mongoose = require("mongoose");

const systemEventSchema = new mongoose.Schema(
    {
        station: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Station"
        },

        level: {
            type: String,
            enum: ["INFO", "WARNING", "ERROR"],
            default: "INFO"
        },

        type: {
            type: String,
            required: true
        },

        message: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "SystemEvent",
    systemEventSchema
);