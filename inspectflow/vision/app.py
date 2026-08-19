import os

from flask import Flask, jsonify

from detector import VisionDetector


app = Flask(__name__)


BASE_DIR = os.path.dirname(
    os.path.abspath(__file__)
)

VIDEO_DIR = os.path.join(
    BASE_DIR,
    "..",
    "videos"
)


detectors = {
    "cam-01": VisionDetector(
        os.path.join(
            VIDEO_DIR,
            "camera01.mp4"
        )
    ),

    "cam-02": VisionDetector(
        os.path.join(
            VIDEO_DIR,
            "camera02.mp4"
        )
    ),

    "cam-03": VisionDetector(
        os.path.join(
            VIDEO_DIR,
            "camera03.mp4"
        )
    ),

    "cam-04": VisionDetector(
        os.path.join(
            VIDEO_DIR,
            "camera04.mp4"
        )
    )
}


@app.get("/health")
def health():
    return jsonify({
        "status": "ok",
        "service": "InspectFlow Vision",
        "cameras": list(
            detectors.keys()
        )
    })


@app.get(
    "/inspect/<camera_id>"
)
def inspect_camera(camera_id):

    detector = detectors.get(
        camera_id
    )

    if detector is None:
        return jsonify({
            "success": False,
            "error": "Unknown camera"
        }), 404


    success, frame = (
        detector.read_frame()
    )

    if not success:
        return jsonify({
            "success": False,
            "error": "Unable to read frame"
        }), 500


    result = (
        detector.inspect_frame(
            frame
        )
    )


    return jsonify({
        "success": True,
        "station":
            camera_id.upper(),
        **result
    })


if __name__ == "__main__":
    port = int(
        os.environ.get(
            "PORT",
            5001
        )
    )

    app.run(
        host="0.0.0.0",
        port=port,
        debug=False
    )