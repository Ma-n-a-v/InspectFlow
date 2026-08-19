const socket = io();

function updateCameraPlayback(running) {
    const videos =
        document.querySelectorAll(
            ".camera-feed video"
        );

    videos.forEach(video => {
        const feed =
            video.closest(
                ".camera-feed"
            );

        feed.classList.toggle(
            "camera-offline",
            !running
        );

        if (running) {
            video.play()
                .catch(error => {
                    console.error(
                        "Unable to play station video:",
                        error
                    );
                });
        } else {
            video.pause();
        }
    });
}

function updateStationResult(inspection) {
    const station = inspection.station;

    const statusElement =
        document.querySelector(
            `.station-status[data-station="${station}"]`
        );
    const scoreElement =
        document.querySelector(
            `.station-score[data-station="${station}"]`
        );
    const motionElement =
        document.querySelector(
            `.station-motion[data-station="${station}"]`
        );
    const updatedElement =
        document.querySelector(
            `.station-updated[data-station="${station}"]`
        );

    if (!statusElement) {
        return;
    }

    const status = inspection.result || inspection.status || "UNKNOWN";

    statusElement.textContent = status;

    statusElement.className = `station-status status-${status.toLowerCase()}`;

    if (scoreElement) {
        scoreElement.textContent = `${inspection.confidence ?? 0}%`;
    }

    if (motionElement) {
        motionElement.textContent = `${inspection.rawMotion ?? 0}%`;
    }

    if (updatedElement) {
        updatedElement.textContent =
            new Date(
                inspection.timestamp
            ).toLocaleTimeString();
    }
}

async function loadSimulationStatus() {
    try {
        const response =
            await fetch(
                "/api/simulator/status"
            );
        const data = await response.json();
        updateCameraPlayback(
            data.running
        );
    } catch (error) {
        console.error(
            "Unable to load simulation status:",
            error
        );
    }
}

socket.on(
    "simulationStatus",
    data => {
        updateCameraPlayback(
            data.running
        );
    }
);

socket.on(
    "inspectionResult",
    inspection => {
        updateStationResult(
            inspection
        );
    }
);

loadSimulationStatus();