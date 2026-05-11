import string
import math

def generate_password(entropy:bytes, length: int = 16) -> dict:
    chars = string.ascii_letters + string.digits + string.punctuation
    password = "".join(chars[b % len(chars)] for b in entropy[:length])
    entropy_bits = length * math.log2(len(chars))
    return{
        "password":password,
        "length":length,
        "entropy_bits":entropy_bits,
        "charset_size": len(chars)
    }

def estimate_crack_time(entropy_bits: float) -> str:
    combinations = 2 ** entropy_bits
    guesses_per_second = 1_000_000_000
    seconds = combinations/guesses_per_second
    if seconds < 60:
        return "less than a minute"
    elif seconds < 3600:
        return f"{round(seconds/60)}minutes"
    elif seconds < 86400:
        return f"{round(seconds/60)}hours"
    elif seconds < 31536000:
        return f"{round(seconds/60)}days"
    else:
        return f"{round(seconds/60)}years"