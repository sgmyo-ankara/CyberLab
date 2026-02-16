FROM php:7.4-apache

# SQLite için gerekli paketleri yükle
RUN apt-get update && apt-get install -y \
    sqlite3 \
    libsqlite3-dev

# PHP SQLite eklentisini aktif et
RUN docker-php-ext-install pdo pdo_sqlite

# Uygulama dosyalarını kopyala
COPY . /app
COPY index.php /var/www/html/index.php
COPY init.sql /app/init.sql

# DB dosyasını oluştur
RUN touch /app/database.db

# Container açıldığında DB initialize et ve Apache'yi çalıştır
CMD sqlite3 /app/database.db < /app/init.sql && apache2-foreground

