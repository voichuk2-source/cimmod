# ⚡ Быстрая установка CIMM на FastPanel

## Краткая последовательность команд

### 1. Подготовка (от root)

```bash
# Обновление системы
apt update && apt upgrade -y

# Создание структуры
mkdir -p /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
```

### 2. Node.js v20

```bash
# Установка Node.js v20
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs
npm install -g yarn

# Проверка
node -v  # Должно быть v20.x.x
```

### 3. MongoDB

```bash
# Добавление репозитория
curl -fsSL https://pgp.mongodb.com/server-7.0.asc | gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Установка
apt update
apt install -y mongodb-org
systemctl start mongod
systemctl enable mongod
```

### 4. Python venv

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
apt install -y python3-pip python3-venv
python3 -m venv venv
source venv/bin/activate
```

### 5. Размещение файлов

```bash
# Через SCP (с вашего компьютера):
scp -r /path/to/backend root@your-server:/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
scp -r /path/to/frontend root@your-server:/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/

# Права доступа
chown -R cimm_od_ua_usr49:cimm_od_ua_usr49 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
chmod -R 755 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
```

### 6. Backend .env

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend
cat > .env << 'EOF'
MONGO_URL="mongodb://localhost:27017"
DB_NAME="repairapp"
CORS_ORIGINS="https://cimm.od.ua,http://cimm.od.ua"
ADMIN_SECRET="cimm-admin-secret-key-2025"
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="simm11223344"
EOF
```

### 7. Backend зависимости

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
source venv/bin/activate
cd backend
pip install --upgrade pip
pip install -r requirements.txt
mkdir -p uploads
```

### 8. Frontend .env и сборка

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend
cat > .env << 'EOF'
REACT_APP_BACKEND_URL=https://cimm.od.ua
WDS_SOCKET_PORT=443
REACT_APP_ENABLE_VISUAL_EDITS=false
ENABLE_HEALTH_CHECK=false
EOF

yarn install
yarn build
```

### 9. Nginx конфигурация

```bash
cat > /etc/nginx/sites-available/cimm.od.ua << 'EOF'
server {
    listen 80;
    server_name cimm.od.ua www.cimm.od.ua;
    root /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend/build;
    index index.html;
    access_log /var/log/nginx/cimm.od.ua.access.log;
    error_log /var/log/nginx/cimm.od.ua.error.log;

    location /api/ {
        proxy_pass http://localhost:8001/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    location /uploads/ {
        alias /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/uploads/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    location /static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }

    location = /favicon.ico { log_not_found off; access_log off; }
    location = /robots.txt { log_not_found off; access_log off; }
}
EOF

ln -s /etc/nginx/sites-available/cimm.od.ua /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

### 10. Systemd сервис для Backend

```bash
cat > /etc/systemd/system/cimm-backend.service << 'EOF'
[Unit]
Description=CIMM Backend FastAPI Service
After=network.target mongod.service

[Service]
Type=simple
User=cimm_od_ua_usr49
Group=cimm_od_ua_usr49
WorkingDirectory=/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend
Environment="PATH=/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/venv/bin"
ExecStart=/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/venv/bin/python server.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable cimm-backend.service
systemctl start cimm-backend.service
```

### 11. Проверка

```bash
# Статус сервисов
systemctl status mongod
systemctl status cimm-backend.service
systemctl status nginx

# Логи
journalctl -u cimm-backend.service -f
```

### 12. SSL (опционально)

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d cimm.od.ua -d www.cimm.od.ua
```

---

## 🔧 Управление

### Перезапуск сервисов
```bash
systemctl restart cimm-backend.service
systemctl restart nginx
```

### Обновление backend
```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend
# Загрузите новые файлы
systemctl restart cimm-backend.service
```

### Обновление frontend
```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend
# Загрузите новые файлы
yarn build
```

### Просмотр логов
```bash
# Backend
journalctl -u cimm-backend.service -n 100 --no-pager

# Nginx
tail -f /var/log/nginx/cimm.od.ua.error.log
```

---

## ✅ Проверка работы

1. **Сайт**: http://cimm.od.ua
2. **API Health**: http://cimm.od.ua/api/health
3. **Админка**: http://cimm.od.ua/admin (admin / simm11223344)

---

## 🆘 Частые проблемы

**502 Bad Gateway**: Backend не запущен или не слушает 8001
```bash
systemctl restart cimm-backend.service
netstat -tuln | grep 8001
```

**externally-managed-environment**: Забыли активировать venv
```bash
source /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/venv/bin/activate
```

**MongoDB не подключается**: Проверьте статус
```bash
systemctl status mongod
mongosh --eval "db.version()"
```

**Права доступа**:
```bash
chown -R cimm_od_ua_usr49:cimm_od_ua_usr49 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
chmod -R 755 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
```
