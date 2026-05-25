# API

Base URL in development: `http://localhost:8000`

## Health

`GET /api/health`

Returns:

```json
{ "status": "ok" }
```

## Menu

`GET /api/menu`

Returns a list of menu items.

## Reviews

`GET /api/reviews`

Returns public review snippets used on the homepage.

## Bookings

`POST /api/bookings`

```json
{
  "name": "Jane Guest",
  "phone": "+254700000000",
  "date": "2026-06-01",
  "time": "10:30",
  "guests": 2,
  "notes": "Window table",
  "items": [{ "name": "Cappuccino", "quantity": 2 }]
}
```

## Contact

`POST /api/contact`

```json
{
  "name": "Jane Guest",
  "email": "jane@example.com",
  "message": "I would like to discuss group bookings."
}
```
