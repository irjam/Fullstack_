# Интернет магазин - EVBITO

Интернет магазин на подобии авито, где продавцы смогут выкладывать свои товары для продажи, а покупатели смогут покупать их продукты.

## Основные сущности:

1. **User** — класс, отвечающий за пользователей, которые могут публиковать свои товары и покупать товары других людей. У каждого пользователя может быть роль (например, `admin`), которая определяет его права доступа. Администратор может удалять нежелательные товары и управлять площадкой.
2. **Item** — класс, который отвечает за товары, выставляемые пользователями на продажу.
3. **Order** — класс, который хранит информацию о заказах, оформленных пользователями на товары. Включает информацию о товарах, пользователе и статусе заказа.
4. **Review** — класс для отзывов на товары. Покупатели могут оставлять оценки и комментарии к товарам, помогая другим пользователям принимать решения о покупке.

Таким образом, проект содержит три модели данных: `User`, `Item`, `Order`, и `Review`. Модель `User` также поддерживает роль `admin`, которая наделяет пользователя расширенными правами.


Ссылка на figma:
https://www.figma.com/design/WNs7cN4WbJQpN6LKEpp3jv/%D0%9F%D1%80%D0%BE%D0%B5%D0%BA%D1%82_FullStack?node-id=0-1&t=5qaYVQkBPSLF4Eaa-1

## ДЗ 6. REST API

### Локальный запуск

Выполните команды из корня репозитория.

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r backend/requirements.txt
cd backend/app
python manage.py migrate
python manage.py test
python manage.py runserver
```

API доступен на `http://127.0.0.1:8000`. Для защищённых запросов передавайте заголовок `Authorization: Token <токен>` со значением `token` из ответа на вход.

| Метод | Маршрут | Действие | Доступ |
| --- | --- | --- | --- |
| POST | `/api/user/register/` | Регистрация по `username` и `password`. Поле `email` необязательное. | Все |
| POST | `/api/user/login/` | Получить токен по `username` и `password`. | Все |
| POST | `/api/user/logout/` | Отозвать токен. | Вошедший пользователь |
| GET, PATCH | `/api/user/me/` | Просмотреть профиль или изменить `username` и `email`. | Вошедший пользователь |
| DELETE | `/api/user/delete/` | Удалить свой аккаунт. | Вошедший пользователь |
| GET | `/api/item/` | Список активных товаров. Параметр `search` ищет по названию и описанию. | Все |
| GET | `/api/item/<id>/` | Карточка активного товара. | Все |
| GET, POST | `/api/item/my-items/` | Список своих объявлений или создание товара с `name`, `description` и `price`. Изображение `image` можно отправить как `multipart/form-data`. | Вошедший пользователь |
| GET, PATCH | `/api/item/my-items/<id>/` | Просмотреть, изменить или снять товар с продажи через `{"is_active": false}`. | Продавец товара |
| GET, POST | `/api/order/` | Список своих заказов или создание заказа со списком ID товаров в `items`. | Вошедший пользователь |
| GET, PATCH | `/api/order/<id>/` | Просмотреть заказ или изменить `status` с `pending` на `completed` или `cancelled`. | Покупатель заказа |
| GET, POST | `/api/review/item/<id>/reviews/` | Отзывы о товаре. Для публикации укажите `rating` от 1 до 5 и при желании `comment`. | Чтение для всех, публикация после входа |

### Проверка через curl

```bash
curl http://127.0.0.1:8000/api/user/register/ \
  -H 'Content-Type: application/json' \
  -d '{"username":"seller","password":"BrightLantern-2847"}'

curl http://127.0.0.1:8000/api/user/login/ \
  -H 'Content-Type: application/json' \
  -d '{"username":"seller","password":"BrightLantern-2847"}'

curl http://127.0.0.1:8000/api/item/my-items/ \
  -H 'Authorization: Token <токен>' \
  -H 'Content-Type: application/json' \
  -d '{"name":"ThinkPad","description":"Рабочий ноутбук","price":"24500.00"}'

curl 'http://127.0.0.1:8000/api/item/?search=ThinkPad'
```
