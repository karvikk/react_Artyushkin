# OfficeLunch — Доставка готовых обедов в офисы

Готовый учебный проект компании по доставке комплексного питания для сотрудников офисов.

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
- Главная страница с популярными блюдами и наборами
- Каталог товаров
- Поиск по названию и описанию
- Фильтрация по категориям и брендам
- Сортировка (цена, название, калории)
- Карточка товара с выбором количества и дней доставки
- Корзина
- Оформление заказа (компания, офис, контакты)

### Админ-панель (`/admin`)
- Логин: **admin** / **admin123**
- Дашборд со статистикой и диаграммами (Recharts)
- CRUD товаров (добавление, редактирование, удаление)
- Управление категориями (добавление / редактирование / удаление)
- Список заказов + изменение статуса
- Формы с валидацией и предпросмотром изображений

## Быстрый старт

```bash
# 1. Распаковать архив
unzip Delivery-exam.zip
cd Delivery-exam

# 2. Установить зависимости
npm run install:all

# 3. Запустить (API :3001, фронт :5173)
npm run dev
```

Откройте: **http://localhost:5173**

Админка: **http://localhost:5173/admin**  
Логин: `admin` · Пароль: `admin123`

## Структура проекта

```
Delivery-exam/
├── package.json              # concurrently + json-server
├── server/
│   └── db.json               # База данных (products, orders, categories, brands)
├── client/                   # React + TypeScript + Tailwind
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts        # proxy /api → :3001
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── src/
│       ├── main.tsx
│       ├── App.tsx           # маршрутизация
│       ├── api.ts            # Fetch API к REST
│       ├── index.css
│       ├── types/index.ts
│       ├── context/CartContext.tsx
│       ├── components/       # Header, Footer, ProductCard, Filters, Layout
│       └── pages/
│           ├── Home.tsx
│           ├── Catalog.tsx
│           ├── SearchPage.tsx
│           ├── ProductPage.tsx
│           ├── Checkout.tsx
│           └── admin/
│               ├── AdminLogin.tsx
│               ├── AdminLayout.tsx
│               ├── AdminDashboard.tsx
│               ├── ProductsAdmin.tsx
│               ├── ProductForm.tsx
│               ├── CategoriesAdmin.tsx
│               └── OrdersAdmin.tsx
└── README.md
```

## REST API (JSON Server)

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET/POST | /products | Список / создание товара |
| GET/PUT/DELETE | /products/:id | Один товар |
| GET/POST | /orders | Заказы |
| PUT | /orders/:id | Обновление заказа (статус) |
| GET/POST/PUT/DELETE | /categories | Категории |
| GET | /brands | Бренды |

Все запросы с фронта идут на `/api/...` (проксируется Vite на порт 3001).

## Основные страницы

| URL | Описание |
|-----|----------|
| `/` | Главная |
| `/catalog` | Каталог + фильтры + сортировка |
| `/search?q=...` | Результаты поиска |
| `/product/:id` | Карточка товара |
| `/checkout` | Корзина и оформление заказа |
| `/admin` | Вход в админку |
| `/admin/dashboard` | Дашборд |
| `/admin/products` | Управление товарами |
| `/admin/products/new` | Добавление товара |
| `/admin/products/edit/:id` | Редактирование |
| `/admin/categories` | Категории |
| `/admin/orders` | Заказы и статусы |

## Примечания

- Фото товаров — рабочие URL с Unsplash + fallback на placehold.co при ошибке загрузки.
- Корзина сохраняется в `localStorage`.
- Статусы заказов: новый → в обработке → доставляется → выполнен / отменён.
