from sqlalchemy import text

def get_rank_for_score(db, score: int) -> str:
    query = text("""
        SELECT rank 
        FROM ranking_levels
        WHERE min_score <= :score
        AND max_score >= :score
        LIMIT 1
    """)

    result = db.execute(query, {"score": score}).fetchone()

    if result:
        return result[0]

    # Eğer skor hiçbir aralığa girmiyorsa default rank
    return "Newcomer"
