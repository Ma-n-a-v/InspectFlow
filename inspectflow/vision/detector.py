import cv2

class VisionDetector:
    def __init__(self, video_path):
        self.video_path = video_path
        
        self.cap = cv2.VideoCapture(self.video_path)

    def detect(self, image):
        blob = cv2.dnn.blobFromImage(image, scalefactor=1/255.0, size=(224, 224), mean=(0, 0, 0), swapRB=True, crop=False)
        self.model.setInput(blob)
        outputs = self.model.forward()
        return outputs