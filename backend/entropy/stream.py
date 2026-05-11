import cv2
import numpy as np
import subprocess

class StreamEntropy:
    def __init__(self, url: str):
        self.url = url
        self.cap = None
        self.prev_frame = None

    def get_stream_url(self):
        result = subprocess.run(
            ["yt-dlp", "-g", "--format", "best[height <= 480]", self.url],
            capture_output=True, text=True
        )     
        return result.stdout.strip
    
    def start(self):
        stream_url = self.get_stream_url()
        self.cap = cv2.VideoCapture(stream_url)
        return self.cap.isOpened()
    
    def get_entropy(self):
        ret, frame = self.cap.read()
        if not ret:
            return None
        if self.prev_frame is None:
            self.prev_frame = frame
            return None
        diff = cv2.absdiff(frame, self.prev_frame)       
        self.prev_frame = frame
        return diff.flatten().tobytes()
    def stop(self):
        if self.cap:
            self.cap.release()
            self.cap = None
            

