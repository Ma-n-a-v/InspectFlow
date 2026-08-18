const Station = require("../models/Station");

async function seedStations() {
    const stations = [
        {
            code: "CAM-01",
            name: "Inspection Station 01",
            location: "Production Line A",
            status: "ONLINE",
            videoSource: "camera01.mp4"
        },
        {
            code: "CAM-02",
            name: "Inspection Station 02",
            location: "Production Area",
            status: "ONLINE",
            videoSource: "camera02.mp4"
        },
        {
            code: "CAM-03",
            name: "Inspection Station 03",
            location: "Production Line B Automation",
            status: "ONLINE",
            videoSource: "camera03.mp4"
        },
        {
            code: "CAM-04",
            name: "Inspection Station 04",
            location: "Production Line C Automation",
            status: "ONLINE",
            videoSource: "camera04.mp4"
        }
    ];

    for (const station of stations) {
        await Station.findOneAndUpdate(
            { code: station.code },
            station,
            {
                upsert: true,
                new: true
            }
        );
    }

    console.log("Inspection stations initialized");
}

module.exports = seedStations;