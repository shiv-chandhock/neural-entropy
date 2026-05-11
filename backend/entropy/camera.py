import cv2
import numpy as np
class CameraEntropy:
    def __init__(self, source=0):
        self.source = source
        self.cap = None
        self.prev_frame = None

    def start(self):
        self.cap = cv2.VideoCapture(self.source)
        return self.cap.isOpen()
    
    def get_entropy(self):
        ret, frame = self.cap.read()
        if not ret:
            return None
        if self.prev_frame is None:
            self.prev_frame=frame
            return None
        diff = cv2.absdiff(frame, self.prev_frame)
        self.prev_frame=frame
        return diff.flatten().tobytes()
    
    def stop(self):
        if self.cap:
            self.cap.release()
            self.cap = None


