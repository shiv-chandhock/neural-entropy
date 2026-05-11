import hashlib
import os
class EntropyPool:
    def __init__(self):
        self.pool = b""
        self.min_size = 32

    def add(self, data):
        if data:
            self.pool += data

    def has_enough(self):
        return len(self.pool) >= self.min_size

    def extract(self):
        if not self.has_enough():
            return None
        result = hashlib.sha256(self.pool).digest()
        self.pool = b""
        return result 

    def get_random_bytes(self, n):
        output = b""
        while len(output) <  n:
            extracted = self.extract()
            if extracted:
                output += extracted
            else:
                output += os.urandom(n)
        return output[:n]            
