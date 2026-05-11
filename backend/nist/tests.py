import math

def monobit_test(data: bytes) -> bool:
    bits = bin(int.from_bytes(data, 'big'))[2:]
    count = bits.count('1')
    n = len(bits)
    s = abs(count - (n - count))/math.sqrt(n)
    return s < 1.96

def runs_test(data: bytes) -> bool:
    bits = bin(int.from_bytes(data, 'big'))[2:]
    runs = 1
    for i in range(1, len(bits)):
        if bits[i] != bits[i-1]:
            runs += 1
        n = len(bits)
        expected = ((2 * n)-1)/3
        variance = (16 * n - 29)/90    
        z = abs(runs - expected)/math.sqrt(variance)
        return z < 1.96

def entropy_score(data: bytes) -> float:
    from collection import Counter
    counts = Counter(data) 
    total = len(data)
    entropy = 0
    for count in counts.values():
        p = counts/total
        entropy -= p*math.log2(p)
    max_entropy = math.log2(256)
    return round((entropy / max_entropy)*100, 2)

def run_all_tests(data: bytes) -> dict:
    return{
        "monobit": monobit_test(data),
        "runs": runs_test(data),
        "entropy_score": entropy_score(data),
        "passed": monobit_test(data) and runs_test(data)
    }
