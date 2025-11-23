# 🚀 Инструкция по развертыванию cimm.od.ua

**Сервер:** 185.247.21.79  
**Домен:** cimm.od.ua  
**Панель:** FastPanel

---

## 📦 Шаг 1: Подключение к серверу

```bash
ssh simm@185.247.21.79
# Пароль: simm11223344
```

---

## 📥 Шаг 2: Загрузка архивов на сервер

**На вашем ЛОКАЛЬНОМ компьютере** (откройте новый терминал/командную строку):

### Скачайте архивы из Emergent:
1. Откройте файловый менеджер Emergent
2. Найдите файлы:
   - `/tmp/cimm-backend.tar.gz`
   - `/tmp/cimm-frontend.tar.gz`
3. Скачайте их на компьютер

### Загрузите на сервер через SCP:
```bash
# Windows (через PowerShell или установите WinSCP)
scp cimm-backend.tar.gz simm@185.247.21.79:/home/simm/
scp cimm-frontend.tar.gz simm@185.247.21.79:/home/simm/

# Mac/Linux
scp cimm-backend.tar.gz simm@185.247.21.79:/home/simm/
scp cimm-frontend.tar.gz simm@185.247.21.79:/home/simm/
```

**Альтернатива:** Используйте FileZilla или WinSCP для загрузки файлов

---

## 🔧 Шаг 3: Установка необходимого ПО

Подключитесь к серверу и выполните команды:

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
node --version
python3 --version
mongod --version
```

---

## 📂 Шаг 4: Создание структуры проекта

```bash
# Создать директорию
mkdir -p /var/www/cimm.od.ua
cd /var/www/cimm.od.ua

# Создать папки
mkdir backend frontend

# Распаковать архивы
cd /var/www/cimm.od.ua/backend
tar -xzf /home/simm/cimm-backend.tar.gz

cd /var/www/cimm.od.ua/frontend
tar -xzf /home/simm/cimm-frontend.tar.gz

# Проверить что файлы распакованы
ls -la /var/www/cimm.od.ua/backend/
ls -la /var/www/cimm.od.ua/frontend/
```

---

## ⚙️ Шаг 5: Настройка Backend

```bash
cd /var/www/cimm.od.ua/backend

# Установить зависимости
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

# Проверить что всё ок
python3 server.py &
# Подождать 3 секунды и нажать Ctrl+C
```

---

## 🎨 Шаг 6: Настройка Frontend

```bash
cd /var/www/cimm.od.ua/frontend

# Создать .env для production
cat > .env << 'EOF'
REACT_APP_BACKEND_URL=https://cimm.od.ua
EOF

# Установить зависимости
yarn install

# Собрать production build (займет 2-3 минуты)
yarn build

# Проверить что build создан
ls -la build/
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
User=www-data
WorkingDirectory=/var/www/cimm.od.ua/backend
Environment="PATH=/usr/bin:/usr/local/bin"
ExecStart=/usr/bin/python3 -m uvicorn server:app --host 0.0.0.0 --port 8001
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
curl http://localhost:8001/api/services
```

---

## 🌐 Шаг 8: Настройка Nginx

```bash
# Создать конфигурацию Nginx
cat > /etc/nginx/sites-available/cimm.od.ua << 'EOF'
server {
    listen 80;
    server_name cimm.od.ua www.cimm.od.ua;

    # Frontend - static files
    location / {
        root /var/www/cimm.od.ua/frontend/build;
        try_files $uri $uri/ /index.html;
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:8001;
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
        alias /var/www/cimm.od.ua/backend/uploads;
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

# Создать символическую ссылку
ln -sf /etc/nginx/sites-available/cimm.od.ua /etc/nginx/sites-enabled/

# Удалить дефолтный конфиг если есть
rm -f /etc/nginx/sites-enabled/default

# Проверить конфигурацию
nginx -t

# Перезапустить Nginx
systemctl restart nginx
```

---

## 🔒 Шаг 9: Настройка SSL (HTTPS)

```bash
# Установить Certbot
apt install -y certbot python3-certbot-nginx

# Получить SSL сертификат
certbot --nginx -d cimm.od.ua -d www.cimm.od.ua

# Следуйте инструкциям:
# 1. Введите email: ваш_email@gmail.com
# 2. Согласитесь с условиями: Y
# 3. Согласитесь на рассылку (опционально): Y или N
# 4. Выберите редирект с HTTP на HTTPS: 2

# Проверить автообновление
certbot renew --dry-run
```

---

## 🎯 Шаг 10: Настройка DNS (ВАЖНО!)

**В вашем регистраторе домена (где купили cimm.od.ua):**

Добавьте A-записи:
```
Тип: A
Имя: @
Значение: 185.247.21.79
TTL: 3600

Тип: A
Имя: www
Значение: 185.247.21.79
TTL: 3600
```

Подождите 5-30 минут для распространения DNS.

---

## ✅ Шаг 11: Проверка работоспособности

```bash
# Проверить MongoDB
systemctl status mongod

# Проверить Backend
systemctl status cimm-backend
curl http://localhost:8001/api/services

# Проверить Nginx
systemctl status nginx

# Проверить логи backend
journalctl -u cimm-backend -n 50

# Проверить логи Nginx
tail -f /var/log/nginx/error.log
```

**Откройте в браузере:**
- http://185.247.21.79 (должен работать)
- http://cimm.od.ua (после настройки DNS)
- https://cimm.od.ua (после SSL)

---

## 🔧 Полезные команды

```bash
# Перезапустить backend
systemctl restart cimm-backend

# Перезапустить Nginx
systemctl restart nginx

# Посмотреть логи backend
journalctl -u cimm-backend -f

# Посмотреть логи Nginx
tail -f /var/log/nginx/error.log
tail -f /var/log/nginx/access.log

# Обновить код (после изменений)
cd /var/www/cimm.od.ua/frontend
yarn build
systemctl restart nginx

cd /var/www/cimm.od.ua/backend
systemctl restart cimm-backend
```

---

## 🚨 Решение проблем

### Backend не запускается:
```bash
journalctl -u cimm-backend -n 100
# Посмотрите ошибки
```

### 502 Bad Gateway:
```bash
# Проверьте что backend работает
systemctl status cimm-backend
netstat -tlnp | grep 8001

# Перезапустите backend
systemctl restart cimm-backend
```

### MongoDB не работает:
```bash
systemctl status mongod
systemctl start mongod
```

### Frontend не обновляется:
```bash
cd /var/www/cimm.od.ua/frontend
rm -rf build
yarn build
systemctl restart nginx
```

---

## 📋 Важные пути

```
Backend: /var/www/cimm.od.ua/backend/
Frontend: /var/www/cimm.od.ua/frontend/
Frontend Build: /var/www/cimm.od.ua/frontend/build/
Uploads: /var/www/cimm.od.ua/backend/uploads/
Nginx Config: /etc/nginx/sites-available/cimm.od.ua
Backend Service: /etc/systemd/system/cimm-backend.service
Logs Backend: journalctl -u cimm-backend
Logs Nginx: /var/log/nginx/
```

---

## 🎉 После успешного развертывания:

1. **Замените Facebook Pixel ID:**
   - Файл: `/var/www/cimm.od.ua/frontend/build/index.html`
   - Найдите: `fbq('init', '1234567890123456')`
   - Замените на ваш реальный ID
   - Перезапустите Nginx: `systemctl restart nginx`

2. **Зарегистрируйте в Google Search Console:**
   - https://search.google.com/search-console
   - Добавьте `cimm.od.ua`
   - Загрузите sitemap: `https://cimm.od.ua/sitemap.xml`

3. **Админ-панель:**
   - URL: https://cimm.od.ua/admin
   - Логин: admin
   - Пароль: simm11223344

---

## 📞 Нужна помощь?

Если что-то не получается:
1. Проверьте логи (команды выше)
2. Убедитесь что все сервисы запущены
3. Проверьте что порты 80, 443, 8001 открыты
4. Проверьте DNS настройки

---

**Удачи! 🚀**
