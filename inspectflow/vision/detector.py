import cv2
import time


class VisionDetector:
    def __init__(self, video_path):
        self.video_path = video_path

        self.cap = cv2.VideoCapture(video_path)

        if not self.cap.isOpened():
            raise RuntimeError(
                f"Unable to open video: {video_path}"
            )

        self.previous_gray = None

        self.low_motion_started_at = None


    def read_frame(self):
        success, frame = self.cap.read()

        if not success:
            self.cap.set(
                cv2.CAP_PROP_POS_FRAMES,
                0
            )

            success, frame = self.cap.read()

            self.previous_gray = None
            self.low_motion_started_at = None

        return success, frame


    def inspect_frame(self, frame):
        gray = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2GRAY
        )

        gray = cv2.GaussianBlur(
            gray,
            (5, 5),
            0
        )

        if self.previous_gray is None:
            self.previous_gray = gray

            return {
                "status": "STARTING",
                "motionScore": 0,
                "rawMotion": 0
            }


        frame_difference = cv2.absdiff(
            self.previous_gray,
            gray
        )

        _, threshold = cv2.threshold(
            frame_difference,
            25,
            255,
            cv2.THRESH_BINARY
        )

        threshold = cv2.dilate(
            threshold,
            None,
            iterations=2
        )


        changed_pixels = cv2.countNonZero(
            threshold
        )

        total_pixels = (
            threshold.shape[0]
            * threshold.shape[1]
        )


        motion_percentage = (
            changed_pixels
            / total_pixels
        ) * 100


        motion_score = min(
            motion_percentage * 100,
            100
        )


        LOW_MOTION_THRESHOLD = 20


        if motion_score >= LOW_MOTION_THRESHOLD:
            status = "RUNNING"

            self.low_motion_started_at = None

        else:
            if self.low_motion_started_at is None:
                self.low_motion_started_at = time.time()

            idle_seconds = (
                time.time()
                - self.low_motion_started_at
            )

            if idle_seconds >= 30:
                status = "STOPPED"

            elif idle_seconds >= 15:
                status = "WARNING"

            else:
                status = "LOW_ACTIVITY"


        self.previous_gray = gray


        return {
            "status": status,

            "motionScore": round(
                motion_score,
                1
            ),

            "rawMotion": round(
                motion_percentage,
                2
            )
        }


    def release(self):
        self.cap.release()