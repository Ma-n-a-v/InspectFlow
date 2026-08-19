function createInspectionSimulator(io) {
    const stations = [
        "CAM-01",
        "CAM-02",
        "CAM-03",
        "CAM-04"
    ];

    let partNumber = 1000;

    setInterval(() => {
        const station =
            stations[
                Math.floor(
                    Math.random() * stations.length
                )
            ];

        const passed = Math.random() > 0.15;

        const inspection = {
            station,

            partId: `PART-${partNumber++}`,

            result: passed
                ? "PASS"
                : "FAIL",

            confidence: passed
                ? Number(
                    (
                        90 +
                        Math.random() * 9
                    ).toFixed(1)
                )
                : Number(
                    (
                        50 +
                        Math.random() * 25
                    ).toFixed(1)
                ),

            timestamp:
                new Date().toISOString()
        };

        console.log(
            "Inspection generated:",
            inspection
        );

        io.emit(
            "inspectionResult",
            inspection
        );

    }, 2500);
}

module.exports = createInspectionSimulator;