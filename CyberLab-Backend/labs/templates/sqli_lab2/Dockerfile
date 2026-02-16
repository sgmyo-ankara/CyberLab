FROM php:7.4-apache

# SQLite gerekli paketler
RUN apt-get update && apt-get install -y \
    sqlite3 \
    libsqlite3-dev

# PHP SQLite eklentisi
RUN docker-php-ext-install pdo pdo_sqlite

# Lab dosyalarını kopyala
COPY . /app
COPY index.php /var/www/html/index.php
COPY init.sql /app/init.sql

# DB dosyasını oluştur
RUN touch /app/database.db

# Container açıldığında DB init + Apache başlat
CMD sqlite3 /app/database.db < /app/init.sql && apache2-foreground
