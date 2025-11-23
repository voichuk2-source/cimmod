# 🚀 Финальная инструкция развертывания cimm.od.ua

**Проверено на вашем сервере!**

---

## ⚙️ Данные сервера

- **IP:** 185.247.21.79
- **Домен:** cimm.od.ua
- **Путь сайта:** `/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua`
- **Пользователь:** `cimm_od_ua_usr49`
- **ОС:** Ubuntu 24.04.3 LTS
- **SSH:** `ssh simm@185.247.21.79` (пароль: simm11223344)

---

## 📦 Шаг 1: Загрузка файлов на сервер

**Скачайте 3 файла:**
1. https://repair-dashboard-18.preview.emergentagent.com/cimm-backend.tar.gz
2. https://repair-dashboard-18.preview.emergentagent.com/cimm-frontend.tar.gz
3. Эту инструкцию (можно не скачивать, она у вас есть)

**Загрузите через FileZilla/WinSCP:**
```
Хост: 185.247.21.79
Протокол: SFTP
Логин: simm
Пароль: simm11223344
Порт: 22

Загрузите файлы в: /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
```

---

## 🔧 Шаг 2: Подключение к серверу

```bash
ssh simm@185.247.21.79
# Введите пароль: simm11223344

# Переключиться на root
sudo su -
```

---

## 📋 Шаг 3: Установка Node.js 20 (ВАЖНО!)

```bash
# Удалить старый Node.js если есть
apt remove -y nodejs

# Установить Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# Проверить версию (должно быть v20.x)
node --version
```

---

## 📂 Шаг 4: Распаковка архивов

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua

# Очистить старые папки если есть
rm -rf backend frontend

# Создать папки
mkdir backend frontend

# Распаковать backend
cd backend
tar -xzf ../cimm-backend.tar.gz
cd ..

# Распаковать frontend
cd frontend
tar -xzf ../cimm-frontend.tar.gz
cd ..

# Проверить что распаковалось
ls -la backend/
ls -la frontend/
```

---

## ⚙️ Шаг 5: Настройка Backend

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend

# Создать .env файл
cat > .env << 'EOF'
MONGO_URL="mongodb://localhost:27017"
DB_NAME="repairapp"
CORS_ORIGINS="https://cimm.od.ua"
ADMIN_SECRET="cimm-admin-secret-key-2025"
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="simm11223344"
EOF

# Создать папку для загрузок
mkdir -p uploads
chmod 755 uploads

# Создать виртуальное окружение Python
python3 -m venv venv

# Активировать venv и установить зависимости
source venv/bin/activate
pip install -r requirements.txt
deactivate

# Установить права
chown -R cimm_od_ua_usr49:cimm_od_ua_usr49 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/
```

---

## 🎨 Шаг 6: Настройка Frontend

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend

# Создать .env файл
cat > .env << 'EOF'
REACT_APP_BACKEND_URL=https://cimm.od.ua
EOF

# Установить зависимости (займет 2-3 минуты)
yarn install

# Собрать production build (займет 3-5 минут)
yarn build

# Скопировать собранные файлы в корень сайта
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
cp -r frontend/build/* ./
rm -f index.php

# Создать символическую ссылку для uploads
ln -sf backend/uploads uploads

# Установить права
chown -R cimm_od_ua_usr49:cimm_od_ua_usr49 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/

# Проверить что файлы на месте
ls -la index.html
ls -la static/
```

---

## 🔄 Шаг 7: Создание systemd сервиса

```bash
cat > /etc/systemd/system/cimm-backend.service << 'EOF'
[Unit]
Description=CIMM Backend API
After=network.target mongod.service

[Service]
Type=simple
User=cimm_od_ua_usr49
Group=cimm_od_ua_usr49
WorkingDirectory=/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend
Environment="PATH=/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/venv/bin:/usr/bin"
ExecStart=/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/venv/bin/uvicorn server:app --host 127.0.0.1 --port 8001
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

# Запустить сервис
systemctl daemon-reload
systemctl start cimm-backend
systemctl enable cimm-backend

# Проверить статус (должно быть зелёное "active (running)")
systemctl status cimm-backend

# Проверить что backend отвечает
curl http://127.0.0.1:8001/api/services
```

**Если видите JSON с данными - backend работает! ✅**

---

## 🌐 Шаг 8: Настройка Nginx

```bash
# Найти конфигурацию вашего сайта
ls -la /etc/nginx/sites-enabled/ | grep cimm

# Создать/обновить конфигурацию
cat > /etc/nginx/sites-enabled/cimm.od.ua.conf << 'EOF'
server {
    listen 80;
    server_name cimm.od.ua www.cimm.od.ua;

    root /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua;
    index index.html;

    # Логи
    access_log /var/www/cimm_od_ua_usr49/logs/cimm.od.ua.access.log;
    error_log /var/www/cimm_od_ua_usr49/logs/cimm.od.ua.error.log;

    # Frontend - все статические файлы
    location / {
        try_files $uri $uri/ /index.html;
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }

    # Backend API
    location /api {
        proxy_pass http://127.0.0.1:8001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 60s;
        proxy_connect_timeout 60s;
    }

    # Uploaded images
    location /uploads {
        alias /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/uploads;
        expires 1y;
        add_header Cache-Control "public";
    }

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json application/javascript;

    client_max_body_size 10M;
}
EOF

# Удалить дефолтную конфигурацию если мешает
rm -f /etc/nginx/sites-enabled/default

# Проверить конфигурацию
nginx -t

# Если нет ошибок - перезапустить Nginx
systemctl reload nginx
```

---

## 🔒 Шаг 9: Настройка SSL (через FastPanel или Certbot)

**Способ 1: Через FastPanel (проще):**
1. Откройте: https://185.247.21.79:8888
2. Логин: `fastuser` / Пароль: `UCfcVCCO4aqclyIV`
3. Сайты → cimm.od.ua → SSL → Включить Let's Encrypt

**Способ 2: Через Certbot:**
```bash
# Установить Certbot если нет
apt install -y certbot python3-certbot-nginx

# Получить SSL сертификат
certbot --nginx -d cimm.od.ua -d www.cimm.od.ua

# Следуйте инструкциям, выберите редирект с HTTP на HTTPS
```

---

## ✅ Шаг 10: Проверка работоспособности

```bash
# Проверить MongoDB
systemctl status mongod

# Проверить Backend
systemctl status cimm-backend
curl http://127.0.0.1:8001/api/services

# Проверить Nginx
systemctl status nginx

# Проверить файлы frontend
ls -la /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/index.html

# Проверить логи backend
journalctl -u cimm-backend -n 20

# Проверить логи Nginx
tail -n 20 /var/www/cimm_od_ua_usr49/logs/cimm.od.ua.error.log
```

**Откройте в браузере:**
- http://185.247.21.79 (должен открыться сайт)
- http://cimm.od.ua (после настройки DNS)
- https://cimm.od.ua (после SSL)

---

## 🎯 Проверка DNS

Убедитесь что DNS настроен правильно:

```bash
# Проверить DNS
dig cimm.od.ua +short
```

Должен вернуть: `185.247.21.79`

**Если нет - настройте в регистраторе домена:**
```
Тип: A
Имя: @
Значение: 185.247.21.79

Тип: A
Имя: www
Значение: 185.247.21.79
```

---

## 🔧 Полезные команды

```bash
# Перезапустить backend
systemctl restart cimm-backend

# Посмотреть логи backend
journalctl -u cimm-backend -f

# Перезапустить Nginx
systemctl reload nginx

# Посмотреть логи Nginx
tail -f /var/www/cimm_od_ua_usr49/logs/cimm.od.ua.access.log
tail -f /var/www/cimm_od_ua_usr49/logs/cimm.od.ua.error.log

# Проверить что backend слушает порт 8001
netstat -tlnp | grep 8001

# Обновить frontend (после изменений)
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend
yarn build
cp -r build/* /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
systemctl reload nginx

# Обновить backend (после изменений)
systemctl restart cimm-backend
```

---

## 🚨 Решение проблем

### Backend не запускается:
```bash
# Посмотреть подробные логи
journalctl -u cimm-backend -n 100 --no-pager

# Проверить что MongoDB работает
systemctl status mongod

# Попробовать запустить вручную для отладки
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend
source venv/bin/activate
python3 -m uvicorn server:app --host 127.0.0.1 --port 8001
```

### 502 Bad Gateway:
```bash
# Проверить backend
systemctl status cimm-backend
curl http://127.0.0.1:8001/api/services

# Перезапустить оба сервиса
systemctl restart cimm-backend
systemctl reload nginx
```

### Сайт не открывается:
```bash
# Проверить что index.html существует
ls -la /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/index.html

# Проверить права
ls -la /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/

# Проверить Nginx
nginx -t
systemctl status nginx
```

---

## 🎉 После успешного развертывания

**1. Админ-панель:**
- URL: https://cimm.od.ua/admin
- Логин: `admin`
- Пароль: `simm11223344`

**2. Замените Facebook Pixel ID:**
- Файл: `/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/index.html`
- Найдите: `fbq('init', '1234567890123456')`
- Замените на ваш реальный ID

**3. Google Search Console:**
- https://search.google.com/search-console
- Добавьте сайт `cimm.od.ua`
- Загрузите sitemap: `https://cimm.od.ua/sitemap.xml`

**4. Google Tag Manager работает:**
- ID: GTM-NZNPTWPD (уже установлен)

---

## 📋 Итоговая структура

```
/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
├── index.html              # Главная страница
├── static/                 # CSS, JS, images
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── uploads/                # Символическая ссылка
├── backend/
│   ├── server.py
│   ├── models.py
│   ├── .env
│   ├── venv/              # Виртуальное окружение Python
│   └── uploads/           # Загруженные изображения
└── frontend/
    ├── src/
    ├── public/
    └── build/             # Собранные файлы
```

---

## 📞 Важные пути

```
Сайт: /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
Backend: /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/
Backend Service: /etc/systemd/system/cimm-backend.service
Nginx Config: /etc/nginx/sites-enabled/cimm.od.ua.conf
Логи: /var/www/cimm_od_ua_usr49/logs/
```

---

**Время установки: 15-20 минут**

**Удачи! 🚀**
