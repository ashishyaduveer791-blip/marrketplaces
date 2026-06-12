# Database - Schema & Migrations

## 🗄️ Overview

Database schema definitions and migration scripts for PostgreSQL, MongoDB, and Redis.

## 📂 Structure

```
database/
├── postgresql/
│   ├── migrations/          # Alembic migrations
│   │   ├── versions/
│   │   └── env.py
│   ├── schemas/
│   │   ├── users.sql
│   │   ├── products.sql
│   │   ├── orders.sql
│   │   └── payments.sql
│   └── indexes.sql
├── mongodb/
│   ├── schemas/
│   │   ├── collections.js
│   │   └── indexes.js
│   └── migrations/
├── redis/
│   ├── cache-keys.md
│   └── scripts/
└── documentation/
    └── erd.md
```

## 🔑 PostgreSQL Schema

### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    password_hash VARCHAR(255) NOT NULL,
    user_type ENUM('buyer', 'seller', 'delivery_partner') NOT NULL,
    kyc_verified BOOLEAN DEFAULT FALSE,
    status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
```

### Products Table
```sql
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    seller_id UUID NOT NULL REFERENCES users(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    price DECIMAL(10, 2) NOT NULL,
    discount_percentage DECIMAL(5, 2),
    stock_quantity INTEGER DEFAULT 0,
    images JSONB,
    status ENUM('active', 'inactive', 'delisted') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_seller ON products(seller_id);
CREATE INDEX idx_products_category ON products(category);
```

### Orders Table
```sql
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    buyer_id UUID NOT NULL REFERENCES users(id),
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    delivery_address JSONB,
    estimated_delivery DATE,
    actual_delivery DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_orders_buyer ON orders(buyer_id);
CREATE INDEX idx_orders_status ON orders(status);
```

### Payments Table
```sql
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES orders(id),
    amount DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50),
    status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    transaction_id VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_payments_order ON payments(order_id);
CREATE INDEX idx_payments_status ON payments(status);
```

## 🎯 MongoDB Collections

### Audit Logs Collection
```javascript
db.createCollection("audit_logs", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["user_id", "action", "timestamp"],
      properties: {
        user_id: { bsonType: "string" },
        action: { bsonType: "string" },
        resource: { bsonType: "string" },
        changes: { bsonType: "object" },
        timestamp: { bsonType: "date" }
      }
    }
  }
});
```

## ⚡ Redis Key Strategy

```
# User Sessions
user:{user_id}:session:{session_id}
user:{user_id}:refresh_token

# Cache Keys
cache:products:{product_id}
cache:recommendations:{user_id}
cache:search:{query_hash}

# Real-time
notifications:{user_id}
tracking:{order_id}

# Rate Limiting
rate_limit:{endpoint}:{user_id}
```

## 🚀 Running Migrations

### PostgreSQL (Alembic)
```bash
cd database/postgresql
alembic upgrade head          # Apply all migrations
alembic downgrade -1          # Rollback one migration
alembic revision --autogenerate -m "Add new column"
```

## 🔒 Security

- Row-level security (RLS) policies
- Encrypted sensitive data
- Audit logging
- Parameterized queries
- Connection pooling
