from fastapi import APIRouter
from entropy.pool import EntropyPool
from entropy.conditioner import Conditioner
import hashlib
import os

router = APIRouter()
pool = EntropyPool()
conditioner = Conditioner()

@router.get("/health")
def health():
    return{"status": "running"}

@router.post("/generate/bytes")
def generate_bytes(n: int = 32):
    raw = pool.get_random_bytes(n)
    conditioned = conditioner.condition(raw)
    return{
        "bytes": conditioned.hex(),
        "length": len(conditioned),
        "source": "NeuralEntropy"
    }

@router.post("/generate/password")
def generate_password(length: int = 16):
    import string 
    chars = string.ascii_letters + string.digits + string.punctuation
    raw = pool.get_random_bytes(length)
    password = "".join(chars[b % len(chars)]for b in raw)
    entropy_bits = length * 6.5
    return{
        "password": password,
        "length": length,
        "entropy_bits": round(entropy_bits, 2)
    }

@router.post("/generate/key")
def generate_key():
    raw = pool.get_random_bytes(32)
    conditioned = conditioner.condition(raw)
    return{
        "key": conditioned.hex(),
        "type": "AES-256",
        "bits": 256,
        "source": "NeuralEntropy"
    }