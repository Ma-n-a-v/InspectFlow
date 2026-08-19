const SystemEvent = require("../models/SystemEvent");

const Station = require("../models/Station");

let clients = [];

function addClient(res) {
    const clientId = Date.now();
    clients.push({
        id: clientId,
        res
    });
    return clientId;
}

function removeClient(clientId) {
    clients = clients.filter(
        client => client.id !== clientId
    );
}

async function broadcastEvent(event) {
    try {
        let stationId = null;
        if (
            event.station &&
            event.station !== "SYSTEM"
        ) {
            const station =
                await Station.findOne({
                    code: event.station
                });
            if (station) {
                stationId =
                    station._id;
            }
        }

        const savedEvent =
            await SystemEvent.create({
                station: stationId,
                level:
                    event.level ||
                    "INFO",
                type: event.type,
                message: event.message
            });

        const payload = {
            id: savedEvent._id,
            station:
                event.station ||
                "SYSTEM",
            level: savedEvent.level,
            type:savedEvent.type,
            message: savedEvent.message,
            timestamp: savedEvent.createdAt
        };

        clients.forEach(
            client => {
                client.res.write(
                    `data: ${
                        JSON.stringify(
                            payload
                        )
                    }\n\n`
                );
            }
        );

        console.log(
            "System event saved:",
            payload.message
        );

    } catch (error) {
        console.error(
            "System event error:",
            error.message
        );
    }
}


function getClientCount() {
    return clients.length;
}


module.exports = {
    addClient,
    removeClient,
    broadcastEvent,
    getClientCount
};