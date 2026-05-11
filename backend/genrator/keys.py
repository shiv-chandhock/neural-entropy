import os
import hashlib
from cryptography.hazmat.primitives.asymetric import rsa, ec
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.backends import default_backend

def generate_aes_key(entropy: bytes) -> dict:
    key = hashlib.sha256(entropy).digest()
    return{
        "key": key.hex(),
        "type": "AES-256",
        "bits": 256
    }

def generate_rsa_key(entropy: bytes) -> dict:
    private_key = private_key.private_bytes(
        public_exponent=65537,
        key_size=2048,
        backend = default_backend()
    )
    private_pem = private_key.private_bytes(
        encoding=serialization.Encoding.PEM,
        format=serialization.PrivateFormat.PKCS8,
        encryption_algorithm=serialization.NoEncryption()
    )
    return {
        "private_key": private_pem.decode(),
        "type": "RSA-2048",
        "bits" : 2048
    }

def generate_ecc_key(entropy: bytes) -> dict:
    private_key = ec.generate_private_key(
        ec.SECP256R1(),
        default_backend()
    )
    private_pem = private_key.private_bytes(
        encoding=serialization.Encoding.PEM,
        encryption_algorithm=serialization.NoEncryption()  
    )
    return{
        "private_key":private_pem.decode(),
        "type": "ECC-256",
        "bits": 256
    }