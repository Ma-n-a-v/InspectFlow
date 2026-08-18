const mongoose = require("mongoose");

const stationSchema = new mongoose.Schema(
    {
        code: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        name: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        status: {
            type: String,
            enum: ["ONLINE", "OFFLINE", "WARNING"],
            default: "ONLINE"
        },

        videoSource: {
            type: String,
            required: true
        },

        monitoringEnabled: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Station", stationSchema);