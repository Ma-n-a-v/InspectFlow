const socket = io();

socket.on("connect", () => {
    console.log(
        "Connected to InspectFlow server"
    );
});

socket.on(
    "inspectionResult",
    (inspection) => {
        console.log(
            "Inspection received:",
            inspection
        );
    }
);