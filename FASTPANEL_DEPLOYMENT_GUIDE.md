# 🚀 Инструкция по установке сайта CIMM на сервер FastPanel

## 📋 Содержание
1. [Системные требования](#системные-требования)
2. [Подготовка сервера](#подготовка-сервера)
3. [Установка Node.js v20](#установка-nodejs-v20)
4. [Установка и настройка MongoDB](#установка-и-настройка-mongodb)
5. [Настройка Python окружения](#настройка-python-окружения)
6. [Размещение файлов проекта](#размещение-файлов-проекта)
7. [Настройка Backend](#настройка-backend)
8. [Настройка Frontend](#настройка-frontend)
9. [Настройка Nginx](#настройка-nginx)
10. [Создание systemd сервисов](#создание-systemd-сервисов)
11. [Запуск и проверка](#запуск-и-проверка)
12. [Решение проблем](#решение-проблем)

---

## Системные требования

- **OS**: Ubuntu 24.04 (FastPanel)
- **Node.js**: v20.x
- **Python**: 3.12+ (с venv)
- **MongoDB**: 7.0+
- **Nginx**: последняя версия
- **Домен**: cimm.od.ua

---

## Подготовка сервера

### 1. Подключитесь к серверу через SSH

```bash
ssh root@your-server-ip
```

### 2. Обновите систему

```bash
apt update && apt upgrade -y
```

### 3. Создайте структуру каталогов

```bash
# Основной каталог сайта (для FastPanel)
mkdir -p /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
```

---

## Установка Node.js v20

### 1. Удалите старую версию Node.js (если установлена)

```bash
# Проверьте текущую версию
node -v

# Если версия не v20, удалите старую версию
apt remove -y nodejs npm
```

### 2. Установите Node.js v20.x через NodeSource

```bash
# Добавьте репозиторий NodeSource для Node.js v20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -

# Установите Node.js
apt install -y nodejs

# Проверьте версию (должна быть v20.x.x)
node -v
npm -v
```

### 3. Установите Yarn глобально

```bash
npm install -g yarn
yarn --version
```

---

## Установка и настройка MongoDB

### 1. Установите MongoDB 7.0

```bash
# Импортируйте публичный ключ MongoDB
curl -fsSL https://pgp.mongodb.com/server-7.0.asc | \
   gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor

# Создайте файл списка источников для MongoDB
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | \
   tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Обновите локальную базу пакетов
apt update

# Установите MongoDB
apt install -y mongodb-org
```

### 2. Запустите MongoDB

```bash
# Запустите MongoDB
systemctl start mongod

# Включите автозапуск
systemctl enable mongod

# Проверьте статус
systemctl status mongod
```

### 3. Проверьте подключение к MongoDB

```bash
mongosh --eval "db.version()"
```

---

## Настройка Python окружения

### 1. Установите Python и необходимые пакеты

```bash
# Python 3.12 уже должен быть установлен в Ubuntu 24.04
python3 --version

# Установите pip и venv
apt install -y python3-pip python3-venv
```

### 2. Создайте виртуальное окружение для проекта

```bash
# Перейдите в каталог проекта
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua

# Создайте виртуальное окружение
python3 -m venv venv

# Активируйте виртуальное окружение
source venv/bin/activate

# Проверьте, что pip работает
pip --version
```

> ⚠️ **ВАЖНО**: Ubuntu 24.04 требует использования виртуального окружения (venv) для установки Python пакетов. Без этого вы получите ошибку `externally-managed-environment`.

---

## Размещение файлов проекта

### 1. Загрузите файлы проекта на сервер

Вы можете использовать один из способов:

#### Способ А: Через SCP/SFTP

```bash
# На вашем локальном компьютере (откуда у вас есть файлы проекта)
# Замените your-server-ip на IP вашего сервера

# Загрузите backend
scp -r /path/to/your/project/backend root@your-server-ip:/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/

# Загрузите frontend
scp -r /path/to/your/project/frontend root@your-server-ip:/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
```

#### Способ Б: Через Git (если проект в репозитории)

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua

# Клонируйте репозиторий
git clone https://github.com/your-username/your-repo.git .

# Или если репозиторий уже клонирован, обновите его
git pull origin main
```

#### Способ В: Через FastPanel файловый менеджер

1. Войдите в FastPanel
2. Откройте File Manager
3. Перейдите в `/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua`
4. Загрузите архив с проектом и распакуйте его

### 2. Проверьте структуру файлов

После загрузки структура должна выглядеть так:

```
/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/
├── backend/
│   ├── server.py
│   ├── models.py
│   ├── requirements.txt
│   ├── .env (создадим позже)
│   └── uploads/ (создастся автоматически)
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env (создадим позже)
└── venv/ (уже создали)
```

### 3. Установите правильные права доступа

```bash
# Измените владельца всех файлов на пользователя FastPanel
chown -R cimm_od_ua_usr49:cimm_od_ua_usr49 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua

# Установите права доступа
chmod -R 755 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
```

---

## Настройка Backend

### 1. Создайте .env файл для backend

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend

# Создайте .env файл
cat > .env << 'EOF'
MONGO_URL="mongodb://localhost:27017"
DB_NAME="repairapp"
CORS_ORIGINS="https://cimm.od.ua,http://cimm.od.ua"
ADMIN_SECRET="cimm-admin-secret-key-2025"
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="simm11223344"
EOF
```

### 2. Активируйте виртуальное окружение и установите зависимости

```bash
# Активируйте venv (если ещё не активировано)
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
source venv/bin/activate

# Перейдите в каталог backend
cd backend

# Установите зависимости Python
pip install --upgrade pip
pip install -r requirements.txt
```

### 3. Создайте каталог для загрузок

```bash
mkdir -p /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/uploads
chown -R cimm_od_ua_usr49:cimm_od_ua_usr49 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/uploads
chmod 755 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/uploads
```

### 4. Протестируйте backend локально

```bash
# Убедитесь, что venv активирован и вы в каталоге backend
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend
source ../venv/bin/activate

# Запустите сервер для теста
python server.py
```

Вы должны увидеть:
```
INFO:     Started server process [xxxxx]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8001
```

Нажмите `Ctrl+C` для остановки тестового сервера.

---

## Настройка Frontend

### 1. Создайте .env файл для frontend

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend

# Создайте .env файл
cat > .env << 'EOF'
REACT_APP_BACKEND_URL=https://cimm.od.ua
WDS_SOCKET_PORT=443
REACT_APP_ENABLE_VISUAL_EDITS=false
ENABLE_HEALTH_CHECK=false
EOF
```

> ⚠️ **ВАЖНО**: `REACT_APP_BACKEND_URL` должен указывать на ваш домен. Все backend API запросы будут идти через Nginx proxy к `https://cimm.od.ua/api/*`

### 2. Установите зависимости

```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend

# Установите зависимости через yarn
yarn install
```

### 3. Соберите production версию

```bash
# Соберите production build
yarn build
```

Это создаст каталог `build/` с оптимизированной версией приложения.

### 4. Проверьте сборку

```bash
# Проверьте, что каталог build создан
ls -la build/

# Вы должны увидеть index.html и другие файлы
```

---

## Настройка Nginx

### 1. Создайте конфигурационный файл Nginx

```bash
# Создайте конфигурацию для сайта
cat > /etc/nginx/sites-available/cimm.od.ua << 'EOF'
server {
    listen 80;
    server_name cimm.od.ua www.cimm.od.ua;

    # Перенаправление на HTTPS (после настройки SSL)
    # return 301 https://$server_name$request_uri;

    # Корневой каталог для frontend
    root /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend/build;
    index index.html;

    # Логирование
    access_log /var/log/nginx/cimm.od.ua.access.log;
    error_log /var/log/nginx/cimm.od.ua.error.log;

    # Backend API proxy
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
        
        # Увеличенные таймауты
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Загруженные файлы (изображения)
    location /uploads/ {
        alias /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/uploads/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # Статические файлы frontend
    location /static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # React Router - все остальные запросы к index.html
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Отключить логи для favicon и robots
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }

    location = /robots.txt {
        log_not_found off;
        access_log off;
    }
}
EOF
```

### 2. Активируйте конфигурацию

```bash
# Создайте символическую ссылку
ln -s /etc/nginx/sites-available/cimm.od.ua /etc/nginx/sites-enabled/

# Проверьте конфигурацию Nginx
nginx -t
```

Вы должны увидеть:
```
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

### 3. Перезапустите Nginx

```bash
systemctl restart nginx
systemctl status nginx
```

### 4. (Опционально) Настройте SSL с Let's Encrypt

```bash
# Установите Certbot
apt install -y certbot python3-certbot-nginx

# Получите SSL сертификат
certbot --nginx -d cimm.od.ua -d www.cimm.od.ua

# Certbot автоматически обновит конфигурацию Nginx и добавит редирект на HTTPS
```

---

## Создание systemd сервисов

### 1. Создайте systemd сервис для Backend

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
```

### 2. Создайте systemd сервис для Frontend (опционально для dev режима)

> **Примечание**: Для production обычно используется только собранная версия через Nginx. Но если вам нужен dev-сервер:

```bash
cat > /etc/systemd/system/cimm-frontend.service << 'EOF'
[Unit]
Description=CIMM Frontend React Service
After=network.target

[Service]
Type=simple
User=cimm_od_ua_usr49
Group=cimm_od_ua_usr49
WorkingDirectory=/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend
Environment="PATH=/usr/bin"
ExecStart=/usr/bin/yarn start
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF
```

> ⚠️ **Для production**: Этот сервис НЕ нужен, так как frontend уже собран в `build/` и раздаётся через Nginx.

### 3. Активируйте и запустите сервисы

```bash
# Перезагрузите systemd daemon
systemctl daemon-reload

# Включите автозапуск backend
systemctl enable cimm-backend.service

# Запустите backend
systemctl start cimm-backend.service

# Проверьте статус
systemctl status cimm-backend.service
```

---

## Запуск и проверка

### 1. Проверьте, что все сервисы запущены

```bash
# MongoDB
systemctl status mongod

# Backend
systemctl status cimm-backend.service

# Nginx
systemctl status nginx
```

### 2. Проверьте логи

```bash
# Логи backend
journalctl -u cimm-backend.service -f

# Логи Nginx
tail -f /var/log/nginx/cimm.od.ua.error.log
tail -f /var/log/nginx/cimm.od.ua.access.log
```

### 3. Проверьте работу сайта

Откройте в браузере:
- **Frontend**: http://cimm.od.ua (или https://cimm.od.ua если SSL настроен)
- **Backend API**: http://cimm.od.ua/api/health (должен вернуть `{"status":"healthy"}`)

### 4. Проверьте работу админ-панели

1. Откройте: http://cimm.od.ua/admin
2. Войдите с учетными данными:
   - **Логин**: `admin`
   - **Пароль**: `simm11223344`

### 5. Тестирование функциональности

- ✅ Главная страница загружается
- ✅ Калькуляторы работают (/phones, /laptops)
- ✅ Страница контактов с картой (/contacts)
- ✅ Админ-панель (/admin)
- ✅ Загрузка изображений работает
- ✅ Темная/светлая тема переключается
- ✅ SEO мета-теги присутствуют

---

## Решение проблем

### Проблема 1: Backend не запускается

**Симптомы**: 
```
systemctl status cimm-backend.service
● cimm-backend.service - CIMM Backend FastAPI Service
   Active: failed
```

**Решение**:

```bash
# Проверьте логи
journalctl -u cimm-backend.service -n 50

# Проверьте, что venv активирован и зависимости установлены
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua
source venv/bin/activate
cd backend
pip list

# Попробуйте запустить вручную для диагностики
python server.py
```

### Проблема 2: Ошибка "externally-managed-environment"

**Симптомы**: 
```
error: externally-managed-environment
```

**Решение**: Вы забыли создать или активировать виртуальное окружение. Вернитесь к разделу [Настройка Python окружения](#настройка-python-окружения).

### Проблема 3: MongoDB не подключается

**Симптомы**: Backend логи показывают ошибки подключения к MongoDB

**Решение**:

```bash
# Проверьте статус MongoDB
systemctl status mongod

# Если не запущен
systemctl start mongod

# Проверьте порт
netstat -tuln | grep 27017

# Проверьте подключение
mongosh --eval "db.version()"
```

### Проблема 4: 502 Bad Gateway

**Симптомы**: При открытии сайта показывается "502 Bad Gateway"

**Решение**:

```bash
# Проверьте, что backend запущен
systemctl status cimm-backend.service

# Проверьте, что backend слушает на порту 8001
netstat -tuln | grep 8001

# Проверьте логи Nginx
tail -f /var/log/nginx/cimm.od.ua.error.log

# Перезапустите backend
systemctl restart cimm-backend.service
```

### Проблема 5: Node.js версия неправильная

**Симптомы**: 
```
yarn install
error Your current Node version is v18.x.x but this app requires v20.x
```

**Решение**: Вернитесь к разделу [Установка Node.js v20](#установка-nodejs-v20) и обновите Node.js.

### Проблема 6: Права доступа

**Симптомы**: Ошибки "Permission denied" в логах

**Решение**:

```bash
# Установите правильного владельца
chown -R cimm_od_ua_usr49:cimm_od_ua_usr49 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua

# Установите права
chmod -R 755 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua

# Для каталога uploads
chmod 755 /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/uploads
```

### Проблема 7: Frontend показывает ошибки API

**Симптомы**: В консоли браузера ошибки "Failed to fetch", "Network error"

**Решение**:

1. Проверьте `.env` файл frontend:
```bash
cat /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend/.env
```

Должно быть: `REACT_APP_BACKEND_URL=https://cimm.od.ua`

2. Пересоберите frontend:
```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend
yarn build
```

3. Проверьте конфигурацию Nginx (раздел `location /api/`)

---

## 🎉 Поздравляем!

Если все шаги выполнены правильно, ваш сайт CIMM теперь работает на сервере FastPanel!

### Полезные команды для управления

```bash
# Перезапуск всех сервисов
systemctl restart mongod
systemctl restart cimm-backend.service
systemctl restart nginx

# Просмотр логов
journalctl -u cimm-backend.service -f
tail -f /var/log/nginx/cimm.od.ua.error.log

# Проверка статуса
systemctl status mongod
systemctl status cimm-backend.service
systemctl status nginx

# Пересборка frontend после изменений
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend
yarn build
```

### Обновление кода

Когда вы вносите изменения в код:

**Backend**:
```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend
# Загрузите новые файлы (через SCP, Git, или FastPanel)
systemctl restart cimm-backend.service
```

**Frontend**:
```bash
cd /var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend
# Загрузите новые файлы
yarn install  # если изменились зависимости
yarn build
# Nginx автоматически подхватит новые файлы
```

---

## 📞 Контакты

Если возникли вопросы или проблемы при развертывании, обращайтесь к документации FastPanel или в службу поддержки.

**Важные файлы для справки**:
- Backend: `/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/backend/server.py`
- Frontend: `/var/www/cimm_od_ua_usr49/data/www/cimm.od.ua/frontend/.env`
- Nginx: `/etc/nginx/sites-available/cimm.od.ua`
- Systemd: `/etc/systemd/system/cimm-backend.service`

Удачного развертывания! 🚀
