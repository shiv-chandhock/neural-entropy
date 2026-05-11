import time
import hashlib
class HumanEntropy:
    def __init__(self):
        self.timings = []

    def record_event(self):
        self.timings.append(time.time_ns()) 

    def get_entropy(self):
        if (len.timings) < 2:
            return None
        raw = str(self.timings).encode()
        self.timings = []
        return hashlib.sha256(raw).digest()                     