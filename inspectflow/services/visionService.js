const VISION_URL =
    process.env.VISION_SERVICE_URL
    ||
    "http://127.0.0.1:5001";

async function inspectCamera(
    stationCode
) {
    try {

        const cameraId = stationCode.toLowerCase();

        const response =
            await fetch(
                `${VISION_URL}/inspect/${cameraId}`
            );

        if (!response.ok) {
            throw new Error(
                `Vision service returned HTTP ${response.status}`
            );
        }

        const result =
            await response.json();

        if (!result.success) {
            throw new Error(
                result.error ||
                "Vision inspection failed"
            );
        }
        return result;
    } catch (error) {
        throw new Error(
            `Unable to inspect ${stationCode}: ${error.message}`
        );
    }
}
module.exports = {
    inspectCamera
};