const express = require("express");

const router = express.Router();

const {
    addClient,
    removeClient
} = require(
    "../services/eventService"
);

router.get(
    "/stream",
    (req, res) => {
        res.setHeader(
            "Content-Type",
            "text/event-stream"
        );
        res.setHeader(
            "Cache-Control",
            "no-cache"
        );
        res.setHeader(
            "Connection",
            "keep-alive"
        );
        res.flushHeaders();

        const clientId = addClient(res);

        res.write(
            `data: ${JSON.stringify({
                type: "CONNECTED",
                level: "INFO",
                message:
                    "Connected to InspectFlow event stream",
                timestamp:
                    new Date().toISOString()
            })}\n\n`
        );

        req.on(
            "close",
            () => {
                removeClient(
                    clientId
                );
            }
        );
    }
);

module.exports = router;