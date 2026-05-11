import pyaudio
import numpy as np
class AudioEntropy:
    def __init__(self):
        self.audio = pyaudio.PyAudio()
        self.stream = None
        self.chunk = 1024
        self.rate = 44100

    def start(self):
        self.stream = self.audio.open(
            format=pyaudio.paInt16,
            channels=1,
            rate=self.rate,
            input=True,
            frames_per_buffer=self.chuck
        )

    def get_entropy(self):
        data = self.stream.read(self.chunk)
        return data

    def stop(self):
        if self.stream:
            self.stream.stop_stream()
            self.stream.close()
            self.stream.terminate()
