const Station = require("../models/Station");
const Inspection = require("../models/Inspection");
const { inspectCamera } = require("./visionService");
const { broadcastEvent } = require("./eventService");

const previousStatuses = {
    "CAM-01": null,
    "CAM-02": null,
    "CAM-03": null,
    "CAM-04": null
};

let simulatorInterval = null;

async function generateInspection(io) {
    const stationCodes = [
        "CAM-01",
        "CAM-02",
        "CAM-03",
        "CAM-04"
    ];
    for (
        const stationCode
        of stationCodes
    ) {
        try {
            const station =
                await Station.findOne({
                    code: stationCode
                });

            if (!station) {
                console.error(
                    `Station ${stationCode} not found`
                );

                continue;
            }

            const visionResult = await inspectCamera(station.code);

            const currentStatus = visionResult.status || visionResult.result;
            
            const previousStatus = previousStatuses[stationCode];

            if (previousStatus !==currentStatus) {
                handleStatusChange(
                    stationCode,
                    previousStatus,
                    currentStatus
                );

                previousStatuses[stationCode] = currentStatus;
            }

            const realtimeInspection = {
                station: station.code,
                partId: `PART-${Date.now()}-${station.code}`,
                result:
                    visionResult.result
                    ||
                    visionResult.status,

                confidence:
                    visionResult.confidence
                    ??
                    visionResult.motionScore
                    ??
                    0,

                motionScore: visionResult.motionScore,

                rawMotion: visionResult.rawMotion,

                timestamp: new Date()
            };

            io.emit(
                "inspectionResult",
                realtimeInspection
            );

            console.log(
                `${station.code}:`,
                realtimeInspection
            );

        } catch (error) {
            console.error(
                `Vision error ${stationCode}:`,
                error.message
            );
            broadcastEvent({
                station: stationCode,
                type: "VISION_SERVICE_ERROR",
                level: "ERROR",
                message:
                    `${stationCode} vision processing unavailable`
            });
        }
    }
}

function handleStatusChange(stationCode, previousStatus, currentStatus) {
    let level = "INFO";
    let message = `${stationCode} status changed to ${currentStatus}`;
    if (currentStatus === "LOW_ACTIVITY") {
        level = "WARNING";
        message = `${stationCode} low production activity detected`;
    }

    if (currentStatus === "WARNING") {
        level = "WARNING";
        message = `${stationCode} sustained low activity warning`;
    }

    if (currentStatus === "STOPPED") {
        level = "ERROR";
        message = `${stationCode} possible production line stop detected`;
    }

    if (currentStatus === "RUNNING" && previousStatus && previousStatus !== "RUNNING") {
        level = "INFO";
        message = `${stationCode} production activity resumed`;
    }

    broadcastEvent({
        station: stationCode,
        type: "STATUS_CHANGE",
        level,
        previousStatus,
        currentStatus,
        message,
        timestamp: new Date().toISOString()
    });
}

function startSimulator(io) {
    if (simulatorInterval) {
        console.log(
            "Inspection simulator already running"
        );
        return false;
    }

    broadcastEvent({
        type: "SIMULATION_STARTED",

        level: "INFO",

        message: "Production inspection simulation started"
    });

    console.log(
        "Inspection simulator started"
    );

    //immediate test inspection
    generateInspection(io);

    simulatorInterval =
        setInterval(
            () => generateInspection(io),
            5000
        );

    io.emit(
        "simulationStatus",
        {
            running: true
        }
    );

    return true;
}


function stopSimulator(io) {
    if (!simulatorInterval) {
        return false;
    }

    broadcastEvent({
        type: "SIMULATION_STOPPED",

        level: "INFO",

        message: "Production inspection simulation stopped"
    });

    clearInterval(
        simulatorInterval
    );

    simulatorInterval = null;

    console.log(
        "Inspection simulator stopped"
    );

    io.emit(
        "simulationStatus",
        {
            running: false
        }
    );
    return true;
}


function isSimulatorRunning() {
    return simulatorInterval !== null;
}


module.exports = {
    startSimulator,
    stopSimulator,
    isSimulatorRunning
};