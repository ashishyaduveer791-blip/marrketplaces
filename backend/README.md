# Backend - FastAPI Main Service

## 🏗️ Overview

Main REST API service built with FastAPI for handling core marketplace operations.

## 🎯 Features

- **REST API** - High-performance async API
- **Authentication** - JWT, OAuth2, OTP
- **Database** - PostgreSQL with async support
- **Caching** - Redis cache layer
- **Real-time** - WebSocket support
- **Background Jobs** - Celery task queue
- **Documentation** - Auto-generated Swagger UI

## 📂 Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py           # Application entry
│   ├── api/
│   │   ├── v1/
│   │   │   ├── users.py
│   │   │   ├── products.py
│   │   │   ├── orders.py
│   │   │   ├── sellers.py
│   │   │   └── payments.py
│   │   └── deps.py       # Dependencies
│   ├── core/
│   │   ├── config.py     # Configuration
│   │   ├── security.py   # Security utilities
│   │   ���── constants.py
│   ├── models/
│   │   ├── user.py
│   │   ├── product.py
│   │   ├── order.py
│   │   └── seller.py
│   ├── schemas/          # Pydantic schemas
│   ├── db/
│   │   ├── base.py
│   │   ├── session.py
│   │   └── migrations/   # Alembic migrations
│   ├── services/         # Business logic
│   ├── tasks/            # Celery tasks
│   ├── middleware/       # Custom middleware
│   └── utils/
├── tests/                # Unit tests
├── requirements.txt      # Dependencies
├── .env.example
└── docker-compose.yml
```

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- PostgreSQL
- Redis
- Docker (optional)

### Installation

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup environment
cp .env.example .env

# Run migrations
alembic upgrade head

# Start development server
uvicorn app.main:app --reload
```

## 📦 Key Dependencies

```
fastapi==0.104.1
uvicorn==0.24.0
sqlalchemy==2.0.23
alembic==1.12.1
pydantic==2.5.0
python-jose==3.3.0
python-multipart==0.0.6
celery==5.3.4
redis==5.0.1
python-dotenv==1.0.0
pytest==7.4.3
```

## 🔒 Security

- JWT token authentication
- OAuth2 with password flow
- Password hashing (bcrypt)
- CORS configuration
- Rate limiting
- SQL injection prevention

## 📊 Database

### Models
- User
- Product
- Order
- Payment
- Seller
- Review
- Transaction

### Relationships
- User → Orders (One-to-Many)
- Seller → Products (One-to-Many)
- Product → Reviews (One-to-Many)
- Order → OrderItems (One-to-Many)

## 🔄 API Endpoints

### Users
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `GET /api/v1/users/me`
- `PUT /api/v1/users/{id}`

### Products
- `GET /api/v1/products`
- `GET /api/v1/products/{id}`
- `POST /api/v1/products` (seller)
- `PUT /api/v1/products/{id}` (seller)
- `DELETE /api/v1/products/{id}` (seller)

### Orders
- `GET /api/v1/orders`
- `POST /api/v1/orders`
- `GET /api/v1/orders/{id}`
- `PUT /api/v1/orders/{id}/status`

### Payments
- `POST /api/v1/payments`
- `GET /api/v1/payments/{id}`
- `POST /api/v1/payments/{id}/verify`

## 🧪 Testing

```bash
pytest
pytest --cov=app tests/
```

## 📚 API Documentation

Swagger UI: `http://localhost:8000/docs`
ReDoc: `http://localhost:8000/redoc`

## 🚀 Deployment

```bash
# Docker build
docker build -t marketplace-api:latest .

# Docker run
docker run -p 8000:8000 marketplace-api:latest
```
