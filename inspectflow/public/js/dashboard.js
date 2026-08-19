const socket = io();

let total = 0;
let passed = 0;
let failed = 0;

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


        updateStationResult(
            inspection
        );
    }
);


function updateStationResult(
    inspection
) {

    const cards =
        document.querySelectorAll(
            ".station-card"
        );

    cards.forEach((card) => {

        const stationCode =
            card.querySelector("h4")
                ?.textContent
                .trim();

        if (
            stationCode ===
            inspection.station
        ) {

            const result =
                card.querySelector(
                    ".inspection-result strong"
                );

            result.textContent =
                `${inspection.result} · ${inspection.confidence}%`;

            result.className =
                inspection.result === "PASS"
                    ? "result-pass"
                    : "result-fail";
        }
    });
}