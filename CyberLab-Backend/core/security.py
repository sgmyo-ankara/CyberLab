import httpx
from fastapi import HTTPException
from core.config import settings

async def verify_turnstile(token: str):
    """
    Cloudflare Turnstile token'ını doğrular.
    """
    # Frontend henüz hazır değilse hata almamak için geçici olarak True dönebilirsin
    # Ama production'da mutlaka token kontrolü yapılmalı.
    if not token:
        raise HTTPException(
            status_code=400, 
            detail="Security verification (Captcha) missing."
        )

    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(
                "https://challenges.cloudflare.com/turnstile/v0/siteverify",
                data={
                    "secret": settings.CF_TURNSTILE_SECRET,
                    "response": token,
                },
                timeout=5.0
            )
            data = response.json()
            
            if not data.get("success"):
                print(f"DEBUG: Turnstile Fail -> {data.get('error-codes')}")
                raise HTTPException(
                    status_code=400, 
                    detail="Security verification failed."
                )
            
            return True

        except Exception as e:
            print(f"DEBUG: Turnstile Connection Error -> {e}")
            raise HTTPException(
                status_code=503, 
                detail="Verification service unavailable."
            )
