import os
import subprocess

NGINX_CONF_DIR = "/etc/nginx/conf.d"

# /etc/nginx/conf.d/<lab_id>.conf dosyası oluşturur.

def create_nginx_config(lab_id: str, port: int, domain: str):
    subdomain = f"{lab_id}.{domain}"
    config_path = f"{NGINX_CONF_DIR}/{lab_id}.conf"

    config = f"""
server {{
    listen 80;
    server_name {subdomain};

    # --- RATE LIMIT ---
    # Global zone nginx.conf içinde tanımlı olmalı:
    # limit_req_zone $binary_remote_addr zone=globalLimit:10m rate=10r/s;
    limit_req zone=globalLimit burst=20 nodelay;

    # --- Big requests support ---
    client_max_body_size 20m;

    location / {{
        proxy_pass http://127.0.0.1:{port};

        # Standard reverse-proxy headers
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        # --- WebSocket upgrade ---
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";

        # --- Timeouts ---
        proxy_read_timeout 300;
        proxy_connect_timeout 300;
        proxy_send_timeout 300;
    }}
}}
""".strip()

    with open(config_path, "w") as f:
        f.write(config)

    return config_path

# /etc/nginx/conf.d/<lab_id>.conf dosyasını siler


def delete_nginx_config(lab_id: str):
    config_path = f"{NGINX_CONF_DIR}/{lab_id}.conf"

    if os.path.exists(config_path):
        os.remove(config_path)


def reload_nginx():
    test = subprocess.run(["nginx", "-t"], capture_output=True)

    if test.returncode != 0:
        raise Exception(f"NGINX config hatası:\n{test.stderr.decode()}")

    subprocess.run(["systemctl", "reload", "nginx"])
