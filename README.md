# Gym Equipment Website

Basic fullstack gym equipment e-commerce website.

## Stack

- **web**: React (Vite) + Nginx
- **app**: Node.js + Express
- **db**: PostgreSQL 16

## Quick Start

```bash
# Start all services
docker compose up --build

# Open in browser
http://localhost:8080
```

## Services

| Service | Port (host) | Description          |
|---------|-------------|----------------------|
| web     | 8080        | Frontend + reverse proxy |
| app     | internal    | Backend API          |
| db      | internal    | PostgreSQL           |

## API Endpoints

- `GET  /api/products`          – List all products
- `GET  /api/products/:id`      – Get single product
- `GET  /api/categories`        – List categories
- `GET  /api/products?category=1` – Filter by category

## Project Structure

```
gym-equipment/
├── docker-compose.yml
├── .env
├── web/          # React frontend
├── app/          # Express backend
└── db/           # Database init script
```

## Stop

```bash
docker compose down
```

To also remove the database volume:

```bash
docker compose down -v
```
