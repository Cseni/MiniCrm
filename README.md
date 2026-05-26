# Mini CRM

Мини CRM-система для управления заявками клиентов.

## Стек технологий

### Backend

- ASP.NET Core (.NET 8)
- Entity Framework Core
- PostgreSQL
- Swagger / OpenAPI

### Frontend

- React
- TypeScript
- Vite

### Инфраструктура

- Docker
- Docker Compose

## Функционал

Реализованы:

- просмотр списка заявок;
- создание заявки;
- изменение статуса заявки;
- удаление заявки;
- поиск по имени клиента;
- фильтр по статусу;
- REST API;
- Swagger-документация;
- запуск через Docker Compose.

## Структура проекта

Проект состоит из трёх основных частей:

- `MiniCrm.Api` — backend-приложение на ASP.NET Core;
- `minicrm-frontend` — frontend-приложение на React;
- `docker-compose.yml` — файл для запуска backend, frontend и PostgreSQL через Docker.

## Запуск проекта через Docker

### Требования

Перед запуском должны быть установлены:

- Docker Desktop
- Docker Compose

### Запуск

В корневой папке проекта выполнить команду:

```bash
docker compose up --build
```

### После запуска

Приложение будет доступно по адресам:

- Frontend: http://localhost:3000
- Backend Swagger: http://localhost:8080/swagger

## Локальный запуск без Docker

### Backend

Перейти в папку backend-проекта:

```bash
cd MiniCrm.Api
```

Запустить backend:

```bash
dotnet run
```

Swagger будет доступен по адресу:

```text
https://localhost:7125/swagger
```

### Frontend

Перейти в папку frontend-проекта:

```bash
cd minicrm-frontend
```

Установить зависимости:

```bash
npm install
```

Запустить frontend:

```bash
npm run dev
```

Frontend будет доступен по адресу:

```text
http://localhost:5173
```

## База данных

В проекте используется PostgreSQL.

Подключение к базе данных задаётся через `ConnectionStrings`.

Миграции Entity Framework применяются автоматически при запуске backend-приложения.


# Основные возможности API
- Получить список заявок
- GET /api/Requests
- Создать заявку
- POST /api/Requests
- Изменить заявку
- PUT /api/Requests/{id}
- Удалить заявку
- DELETE /api/Requests/{id}

## Автор
Попова Вероника Александровна 

Тестовое задание Full Stack Developer