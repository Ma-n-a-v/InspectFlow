const socket = io();

let total =
    Number(
        document.getElementById(
            "total-inspections"
        ).textContent
    ) || 0;

let passed =
    Number(
        document.getElementById(
            "passed-inspections"
        ).textContent
    ) || 0;

let failed =
    Number(
        document.getElementById(
            "failed-inspections"
        ).textContent
    ) || 0;

const totalElement =
    document.getElementById(
        "total-inspections"
    );

const passedElement =
    document.getElementById(
        "passed-inspections"
    );

const failedElement =
    document.getElementById(
        "failed-inspections"
    );

const inspectionTable =
    document.getElementById(
        "inspection-table"
    );


socket.on("connect", () => {
    console.log(
        "Connected to InspectFlow"
    );
});


socket.on(
    "inspectionResult",
    (inspection) => {

        total++;

        if (
            inspection.result === "PASS"
        ) {
            passed++;
        } else {
            failed++;
        }

        totalElement.textContent =
            total;

        passedElement.textContent =
            passed;

        failedElement.textContent =
            failed;


        if (
            inspectionTable.children.length === 1 &&
            inspectionTable.children[0]
                .children.length === 1
        ) {
            inspectionTable.innerHTML = "";
        }


        const row =
            document.createElement("tr");

        const time =
            new Date(
                inspection.timestamp
            ).toLocaleTimeString();


        row.innerHTML = `
            <td>${time}</td>

            <td>
                ${inspection.station}
            </td>

            <td>
                ${inspection.partId}
            </td>

            <td>
                <span class="
                    result-badge
                    ${inspection.result.toLowerCase()}
                ">
                    ${inspection.result}
                </span>
            </td>

            <td>
                ${inspection.confidence}%
            </td>
        `;

        inspectionTable.prepend(row);


        if (
            inspectionTable.children
                .length > 10
        ) {
            inspectionTable
                .lastElementChild
                .remove();
        }


        updateStationResult(inspection);
    }
);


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

    const status =
        inspection.result ||
        "UNKNOWN";

    statusElement.textContent = status;

    statusElement.className = `station-status status-${status.toLowerCase()}`;

    scoreElement.textContent = `${inspection.confidence ?? 0}%`;

    motionElement.textContent = `${inspection.rawMotion ?? 0}%`;

    updatedElement.textContent =
        new Date(
            inspection.timestamp
        ).toLocaleTimeString();
}

const startButton =
    document.getElementById(
        "start-simulation"
    );

const stopButton =
    document.getElementById(
        "stop-simulation"
    );

const simulationStatus =
    document.getElementById(
        "simulation-status"
    );


function updateSimulationUI(
    running
) {
    simulationStatus.textContent =
        running
            ? "RUNNING"
            : "STOPPED";

    startButton.disabled =
        running;

    stopButton.disabled =
        !running;
}

function updateCameraPlayback(running) {
    const cameraFeeds =
        document.querySelectorAll(
            ".camera-feed"
        );
    cameraFeeds.forEach((feed) => {
        const video =
            feed.querySelector("video");
        feed.classList.toggle(
            "camera-offline",
            !running
        );
        if (running) {
            video.play().catch(() => {});
        } else {
            video.pause();
        }
    });
}

async function loadSimulationStatus() {
    try {
        const response =
            await fetch(
                "/api/simulator/status"
            );

        const data =
            await response.json();

        updateSimulationUI(
            data.running
        );

        updateCameraPlayback(
            data.running
        );

    } catch (error) {
        console.error(
            "Unable to read simulator status",
            error
        );
    }
}


startButton.addEventListener(
    "click",
    async () => {

        const response =
            await fetch(
                "/api/simulator/start",
                {
                    method: "POST"
                }
            );

        const data =
            await response.json();

        updateSimulationUI(
            data.running
        );
    }
);


stopButton.addEventListener(
    "click",
    async () => {

        const response =
            await fetch(
                "/api/simulator/stop",
                {
                    method: "POST"
                }
            );

        const data =
            await response.json();

        updateSimulationUI(
            data.running
        );
    }
);


socket.on(
    "simulationStatus",
    (data) => {
        updateSimulationUI(
            data.running
        );

        updateCameraPlayback(
            data.running
        );
    }
);


loadSimulationStatus();