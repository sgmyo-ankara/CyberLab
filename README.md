# CyberLab – Cybersecurity Lab Platform

PentestMap, modern siber güvenlik eğitimleri için tasarlanmış, **ephemeral (geçici) laboratuvarlar** üzerinden çalışan, **container tabanlı** bir penetration testing platformudur.

Sistem; kullanıcı doğrulamasından laboratuvar orkestrasyonuna, flag doğrulamadan skor & ranking mekanizmasına kadar tüm süreci **uçtan uca otomatik** olarak yönetir.

---

## Temel Amaç

- Gerçekçi penetration testing ortamları sunmak  
- Kullanıcı başına izole, süreli lab’ler oluşturmak  
- Docker tabanlı, hızlı ve ölçeklenebilir altyapı sağlamak  
- Eğitim, CTF ve pratik odaklı bir platform üretmek  

---

## Genel Mimari

PentestMap **tek bir ana sunucu** üzerinde çalışan ama **katmanlı** bir mimariye sahiptir.


---

## Sistem Bileşenleri

### Frontend (React + Vite)

Frontend, kullanıcı arayüzünü ve tüm etkileşimi yönetir.

**Sorumluluklar:**
- Firebase Authentication
- Email verification akışı
- Aktif lab’lerin listelenmesi
- Lab başlatma / durdurma
- Flag submit işlemleri
- Leaderboard ve profil ekranları

Frontend, backend ile **tamamen REST API** üzerinden haberleşir.

---

### Authentication & Kullanıcı Yönetimi

- Kimlik doğrulama **Firebase Authentication** ile yapılır  
- Backend her istekte Firebase ID Token doğrular  
- Email verification durumu **canlı olarak Firebase’den çekilir**
- Kullanıcılar ilk girişte otomatik olarak veritabanına eklenir

---

### Cloudflare Turnstile

- Bot ve abuse koruması sağlar  
- Yeni kullanıcı oluşturulurken zorunlu çalışır  
- Token frontend’den backend’e header ile gönderilir  
- Doğrulama backend tarafında yapılır  

---

### Backend (FastAPI)

Backend sistemin **merkezi otoritesidir**.

**Ana görevler:**
- Auth & authorization
- Lab lifecycle yönetimi
- Docker container kontrolü
- Nginx config üretimi
- Flag doğrulama
- Skor & rank hesaplama


---

### Lab Orchestration (Docker)

Lab’ler **ephemeral container** olarak çalışır.

#### Lab Başlatma Akışı

1. Kullanıcı lab başlatır  
2. Backend template’i DB’den okur  
3. Docker container başlatılır
4. Host port otomatik atanır  
5. Nginx config oluşturulur  
6. Subdomain aktif edilir  


#### Lab Özellikleri

- Kullanıcıya özel  
- Süreli (timeout)  
- Otomatik kapanır  
- İzole çalışır  

---

### Private Docker Registry

Lab image’leri **public Docker Hub yerine private registry** üzerinden çekilir.



Bu yaklaşım:
- Lab kodlarının kontrolünü platformda tutar  
- Versioning ve custom lab geliştirmeyi kolaylaştırır  
- Ürünleşme için gereklidir  

---

### Database (PostgreSQL)

PostgreSQL, sistemin **state ve skor verilerini** tutar.

**Temel tablolar:**
- `users`
- `templates`
- `labs`
- `lab_flags`
- `solved_flags`
- `ranking_levels`

Veritabanı `init.sql` dosyası ile sıfırdan kurulabilir.

---

## Lab & Flag Sistemi

- Her lab template birden fazla flag içerebilir  
- Flag’ler template bazlıdır  
- Aynı flag iki kez çözülemez  
- Flag çözümü skor kazandırır  
- Skora göre rank otomatik güncellenir  

---

## Ranking Sistemi

| Rank | Score |
|------|-------|
| Newcomer | 0–99 |
| Bronze | 100–299 |
| Silver | 300–599 |
| Gold | 600–999 |
| Diamond | 1000+ |

Rank hesaplaması backend tarafından **dinamik** olarak yapılır.

---

## İletişim & Ek Bilgiler

Bu dokümantasyon, sistemin temel mimarisini ve kurulum adımlarını kapsar.  
Daha detaylı mimari açıklamalar, deployment senaryoları, katkı rehberi veya özel kullanım senaryoları için benimle iletişime geçebilirsiniz.

**Email:**  
- ecan8320@gmail.com

**GitHub:**  
- https://github.com/c4nng

**LinkedIn:**  
- https://www.linkedin.com/in/c4nng/

Her türlü geri bildirim, katkı ve teknik tartışma memnuniyetle karşılanır.
