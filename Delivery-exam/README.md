# OfficeLunch — Доставка готовых обедов в офисы

Полноценный веб-проект компании по доставке комплексного питания для сотрудников офисов.

## Стек технологий

- **TypeScript**
- **React 18** + **Vite**
- **React Router DOM v6**
- **Tailwind CSS**
- **JSON Server** (REST API)
- **Fetch API**
- **Recharts** (диаграммы в админке)

## Функционал

### Публичная часть
- Главная страница с популярными блюдами
- Каталог товаров
- Поиск по названию и описанию
- Фильтрация по категориям и брендам
- Сортировка (цена, название, калории)
- Карточка товара
- Корзина с выбором дней доставки и количества
- Оформление заказа

### Админ-панель (`/admin`)
- Логин: `admin` / `admin123`
- Дашборд со статистикой и диаграммами
- CRUD товаров (добавление, редактирование, удаление)
- Управление категориями
- Список заказов + изменение статуса
- Формы с валидацией и предпросмотром изображений

## Запуск

```bash
# Установка зависимостей
npm run install:all

# Запуск (API на :3001, фронт на :5173)
npm run dev
```

Откройте http://localhost:5173

Админка: http://localhost:5173/admin

## Структура

```
Delivery-exam/
├── server/db.json          # База данных JSON Server
├── client/                 # React + TypeScript + Tailwind
│   ├── src/
│   │   ├── components/     # UI-компоненты
│   │   ├── pages/          # Страницы (в т.ч. admin/)
│   │   ├── context/        # CartContext
│   │   ├── types/          # TypeScript-типы
│   │   └── api.ts          # Работа с REST API
│   └── ...
└── package.json
```

## API (JSON Server)

- `GET/POST /products`
- `GET/PUT/DELETE /products/:id`
- `GET/POST /orders`
- `PUT /orders/:id`
- `GET/POST/PUT/DELETE /categories`
- `GET /brands`
