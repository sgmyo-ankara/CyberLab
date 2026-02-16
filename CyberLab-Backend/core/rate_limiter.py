import time

# memory cache (global)
rate_cache = {}

def rate_limit(key: str, limit: int, per_seconds: int):
    now = time.time()

    if key not in rate_cache:
        rate_cache[key] = []

    # eski kayıtları temizle
    rate_cache[key] = [t for t in rate_cache[key] if now - t < per_seconds]

    if len(rate_cache[key]) >= limit:
        return False  # limit exceeded

    rate_cache[key].append(now)
    return True
