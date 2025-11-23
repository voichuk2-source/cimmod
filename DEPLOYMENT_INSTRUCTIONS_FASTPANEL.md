# 🚀 Инструкция по развертыванию cimm.od.ua на FastPanel

**Сервер:** 185.247.21.79  
**Домен:** cimm.od.ua  
**Путь сайта:** `/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua`  
**Панель:** https://185.247.21.79:8888

---

## 📦 Шаг 1: Подключение к серверу

```bash
ssh simm@185.247.21.79
# Пароль: simm11223344
```

---

## 📥 Шаг 2: Загрузка архивов на сервер

**Способ A: Через FileZilla/WinSCP (проще)**
```
Хост: 185.247.21.79
Протокол: SFTP
Логин: simm
Пароль: simm11223344
Порт: 22

Загрузите файлы в: /home/simm/
```

**Способ B: Через SCP с вашего компьютера**
```bash
scp cimm-backend.tar.gz simm@185.247.21.79:/home/simm/
scp cimm-frontend.tar.gz simm@185.247.21.79:/home/simm/
```

---

## 🔧 Шаг 3: Установка необходимого ПО

```bash
# Переключиться на root
sudo su -

# Обновить систему
apt update

# Установить Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs

# Установить Python и pip
apt install -y python3 python3-pip python3-venv

# Установить MongoDB
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
   gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor

echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | \
   tee /etc/apt/sources.list.d/mongodb-org-7.0.list

apt-get update
apt-get install -y mongodb-org

# Запустить MongoDB
systemctl start mongod
systemctl enable mongod

# Установить Yarn
npm install -g yarn

# Проверить версии
node --version   # должно быть v18.x
python3 --version # должно быть 3.10+
mongod --version
```

---

## 📂 Шаг 4: Подготовка структуры проекта

```bash
# Перейти в директорию сайта
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua

# Создать папки для backend и frontend
mkdir -p backend frontend

# Распаковать backend
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend
tar -xzf /home/simm/cimm-backend.tar.gz

# Распаковать frontend
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend
tar -xzf /home/simm/cimm-frontend.tar.gz

# Проверить что файлы распакованы
ls -la /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/
ls -la /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend/
```

---

## ⚙️ Шаг 5: Настройка Backend

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend

# Установить зависимости Python
pip3 install -r requirements.txt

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

# Проверить права доступа (важно для FastPanel)
chown -R usr49:usr49 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/
```

---

## 🎨 Шаг 6: Настройка Frontend

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend

# Создать .env для production
cat > .env << 'EOF'
REACT_APP_BACKEND_URL=https://cimm.od.ua
EOF

# Установить зависимости (займет 3-5 минут)
yarn install

# Собрать production build (займет 2-3 минуты)
yarn build

# Переместить собранные файлы в корень сайта
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
rm -rf frontend/build/.gitkeep
cp -r frontend/build/* ./

# Создать символическую ссылку для uploads
ln -s backend/uploads uploads

# Проверить структуру
ls -la /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/

# Установить правильные права
chown -R usr49:usr49 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
```

---

## 🔄 Шаг 7: Создание systemd сервиса для Backend

```bash
cat > /etc/systemd/system/cimm-backend.service << 'EOF'
[Unit]
Description=CIMM Backend API
After=network.target mongod.service

[Service]
Type=simple
User=usr49
Group=usr49
WorkingDirectory=/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend
Environment="PATH=/usr/bin:/usr/local/bin"
ExecStart=/usr/bin/python3 -m uvicorn server:app --host 127.0.0.1 --port 8001
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

# Запустить сервис
systemctl daemon-reload
systemctl start cimm-backend
systemctl enable cimm-backend

# Проверить статус
systemctl status cimm-backend

# Проверить что backend отвечает
curl http://127.0.0.1:8001/api/services
```

---

## 🌐 Шаг 8: Настройка Nginx (FastPanel)

FastPanel уже создал базовую конфигурацию Nginx. Нам нужно её обновить:

```bash
# Найти конфигурационный файл
ls -la /etc/nginx/sites-enabled/ | grep cimm

# Обычно это будет что-то вроде:
# /etc/nginx/sites-enabled/cimm.od.ua.conf

# Создать правильную конфигурацию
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

# Проверить конфигурацию
nginx -t

# Если ошибок нет - перезапустить Nginx
systemctl reload nginx
```

---

## 🔒 Шаг 9: Настройка SSL через FastPanel

**Самый простой способ - через панель FastPanel:**

1. Зайдите в FastPanel: https://185.247.21.79:8888
2. Логин: `fastuser` / Пароль: `UCfcVCCO4aqclyIV`
3. Перейдите: **"Сайты"** → **"cimm.od.ua"**
4. Нажмите **"SSL"** или **"Let's Encrypt"**
5. Включите SSL для домена
6. FastPanel автоматически получит сертификат и настроит редирект

**Или через командную строку:**

```bash
# Установить Certbot (если еще не установлен)
apt install -y certbot python3-certbot-nginx

# Получить SSL сертификат
certbot --nginx -d cimm.od.ua -d www.cimm.od.ua

# Следуйте инструкциям
# Выберите опцию 2 (редирект с HTTP на HTTPS)
```

---

## 🎯 Шаг 10: Проверка DNS

**Убедитесь что DNS настроен правильно:**

```bash
# Проверить DNS
dig cimm.od.ua +short
# Должно вернуть: 185.247.21.79

# Или через nslookup
nslookup cimm.od.ua
```

**Если DNS не настроен:**
1. Зайдите к регистратору домена
2. Добавьте A-записи:
   - `@` → `185.247.21.79`
   - `www` → `185.247.21.79`
3. Подождите 5-30 минут

---

## ✅ Шаг 11: Финальная проверка

```bash
# Проверить MongoDB
systemctl status mongod

# Проверить Backend
systemctl status cimm-backend
curl http://127.0.0.1:8001/api/services

# Проверить Nginx
systemctl status nginx

# Проверить логи backend
journalctl -u cimm-backend -n 50

# Проверить логи Nginx
tail -f /var/www/cimm_od_ua_usr49/logs/cimm.od.ua.error.log

# Проверить права доступа
ls -la /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
```

**Откройте в браузере:**
- http://185.247.21.79 (должен работать сразу)
- http://cimm.od.ua (после настройки DNS)
- https://cimm.od.ua (после настройки SSL)

---

## 🔧 Полезные команды для FastPanel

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

# Обновить frontend (после изменений)
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend
yarn build
cp -r build/* /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
systemctl reload nginx

# Обновить backend (после изменений)
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend
systemctl restart cimm-backend

# Проверить процессы
ps aux | grep python3 | grep uvicorn
ps aux | grep nginx
```

---

## 🚨 Решение проблем

### Backend не запускается:
```bash
# Посмотреть подробные логи
journalctl -u cimm-backend -n 100 --no-pager

# Проверить зависимости
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend
pip3 install -r requirements.txt

# Проверить права
ls -la /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/
chown -R usr49:usr49 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/
```

### 502 Bad Gateway:
```bash
# Проверить что backend работает
systemctl status cimm-backend
curl http://127.0.0.1:8001/api/services

# Проверить порт
netstat -tlnp | grep 8001

# Перезапустить
systemctl restart cimm-backend
systemctl reload nginx
```

### Сайт не открывается:
```bash
# Проверить Nginx
systemctl status nginx
nginx -t

# Проверить права на файлы
ls -la /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
chown -R usr49:usr49 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/

# Проверить что index.html существует
ls -la /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/index.html
```

### MongoDB не работает:
```bash
systemctl status mongod
systemctl start mongod
journalctl -u mongod -n 50
```

---

## 📋 Итоговая структура файлов

```
/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
├── index.html              # Главная страница (из frontend/build)
├── static/                 # CSS, JS, images (из frontend/build)
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── uploads/                # Символическая ссылка на backend/uploads
├── backend/
│   ├── server.py
│   ├── models.py
│   ├── requirements.txt
│   ├── .env
│   └── uploads/           # Загруженные изображения
└── frontend/
    ├── src/
    ├── public/
    ├── package.json
    └── build/             # Собранные файлы
```

---

## 🎉 После успешного развертывания

1. **Админ-панель:**
   - URL: https://cimm.od.ua/admin
   - Логин: `admin`
   - Пароль: `simm11223344`

2. **Замените Facebook Pixel ID:**
   - Файл: `/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/index.html`
   - Найдите: `fbq('init', '1234567890123456')`
   - Замените на ваш реальный ID

3. **Зарегистрируйте в Google Search Console:**
   - https://search.google.com/search-console
   - Добавьте сайт `cimm.od.ua`
   - Загрузите sitemap: `https://cimm.od.ua/sitemap.xml`

4. **Настройте резервное копирование в FastPanel:**
   - Панель → Резервное копирование
   - Включите автоматическое резервное копирование

---

## 📞 Важные пути

```
Сайт: /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
Backend: /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/
Frontend: /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend/
Логи: /var/www/cimm_od_ua_usr49/logs/
Nginx Config: /etc/nginx/sites-enabled/cimm.od.ua.conf
Backend Service: /etc/systemd/system/cimm-backend.service
```

---

**Удачи! 🚀**

При возникновении проблем проверьте логи и права доступа.
