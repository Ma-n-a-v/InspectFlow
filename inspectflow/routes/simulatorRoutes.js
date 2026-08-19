const express = require("express");

const router = express.Router();

const {
    startSimulator,
    stopSimulator,
    isSimulatorRunning
} = require(
    "../services/inspectionSimulator"
);

router.post(
    "/start",
    (req, res, next) => {
        try {
            const io =
                req.app.get("io");
            if (!io) {
                const error =
                    new Error(
                        "Real-time service unavailable"
                    );
                error.status = 503;
                throw error;
            }

            const started =
                startSimulator(io);

            res.json({
                success: true,
                running: true,
                started,
                message:
                    started
                        ? "Inspection simulation started"
                        : "Simulation already running"
            });
        } catch (error) {
            next(error);
        }
    }
);

router.post(
    "/stop",
    (req, res, next) => {
        try {
            const io =
                req.app.get("io");

            const stopped =
                stopSimulator(io);

            res.json({
                success: true,
                running: false,
                stopped,
                message:
                    stopped
                        ? "Inspection simulation stopped"
                        : "Simulation already stopped"
            });
        } catch (error) {
            next(error);
        }
    }
);

router.get(
    "/status",
    (req, res) => {
        res.json({
            running:
                isSimulatorRunning()
        });
    }
);

module.exports = router;