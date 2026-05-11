import hashlib
import os
class Conditioner:
    def __init__(self):
        self.salt = os.urandom(16)

    def condition(self, raw_bytes):
        if not raw_bytes:
            return None
        salted = self.salt + raw_bytes
        return hashlib.sha3_256(salted).digest()  

    def whten(self, data):
        output = b""
        for i in range(0, len(data)-1, 2):
            if data[i] != data[i + 1]:
                output += bytes([data[i] & 1])
        return output           
