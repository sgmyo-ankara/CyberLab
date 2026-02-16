import firebase_admin
from firebase_admin import credentials, auth
from fastapi import Header, HTTPException, Depends
from sqlalchemy.orm import Session
from core.config import settings
from db.session import get_db
from db.models.user import User

# -------------------------------------------------------------------------
# Firebase SDK Başlatma
# -------------------------------------------------------------------------
if not firebase_admin._apps:
    cred = credentials.Certificate(settings.FIREBASE_CREDENTIALS)
    firebase_admin.initialize_app(cred)

# -------------------------------------------------------------------------
# Kimlik Doğrulama ve Canlı Email Senkronizasyonu
# -------------------------------------------------------------------------
def verify_firebase_token(authorization: str = Header(None), db: Session = Depends(get_db)):
    # 1. Header Kontrolü
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing Authorization header")

    token = authorization.split(" ")[1]

    try:
        decoded_token = auth.verify_id_token(token)
        uid = decoded_token.get("uid")

        # CANLI SORGULAMA: Token içindeki bayat 'email_verified' bilgisine güvenmiyoruz.
        # Firebase Admin SDK üzerinden kullanıcının güncel durumunu çekiyoruz.
        # Bu sayede kullanıcı maili onayladığı an Token yenilenmese bile biz doğruluğunu anlarız.
        firebase_user = auth.get_user(uid)
        firebase_verified = firebase_user.email_verified

        # 4. Veritabanı Senkronizasyonu
        db_user = db.query(User).filter(User.user_id == uid).first()

        if db_user:
            # Eğer Firebase "onaylı" diyor ama DB "hayır" diyorsa; DB'yi güncelle
            if firebase_verified and not db_user.email_verified:
                db_user.email_verified = True
                db.commit()
                db.refresh(db_user)
                print(f"DEBUG: [SYNC] Kullanıcı {uid} için DB 'True' yapıldı.")

        # 5. Token objesini güncelleyelim ki endpoint'ler içindeki 'user.get' kontrolleri takılmasın
        decoded_token["email_verified"] = firebase_verified

        return decoded_token

    except Exception as e:
        print(f"DEBUG: Auth Error -> {str(e)}")
        raise HTTPException(status_code=401, detail=f"Invalid or expired token: {str(e)}")
