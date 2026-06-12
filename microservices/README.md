# Microservices - Node.js Services

## 🏗️ Overview

Specialized microservices built with Node.js for specific business domains.

## 🎯 Services

### 1. **Notification Service**
- Push notifications (Firebase, AWS SNS)
- Email notifications
- SMS notifications
- WebSocket real-time updates

### 2. **Payment Service**
- Payment gateway integration (Stripe, Razorpay)
- Transaction processing
- Refund management
- Invoice generation

### 3. **Delivery Service**
- Real-time tracking
- Route optimization
- Delivery assignment
- Partner management

### 4. **Search Service**
- Elasticsearch integration
- NLP-based search
- Filters and facets
- Autocomplete

### 5. **Analytics Service**
- User behavior tracking
- Sales analytics
- Performance metrics
- Reporting

## 📂 Structure

```
microservices/
├── notification-service/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── routes/
│   │   └── middleware/
│   ├── package.json
│   └── docker-compose.yml
├── payment-service/
├── delivery-service/
├── search-service/
├── analytics-service/
└── shared/            # Shared utilities
    ├── logger.js
    └── auth.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm / yarn
- Docker (optional)

### Installation (Notification Service Example)

```bash
cd microservices/notification-service
npm install
npm run dev
```

## 📦 Key Dependencies

```json
{
  "express": "^4.18.2",
  "socket.io": "^4.7.2",
  "firebase-admin": "^12.0.0",
  "redis": "^4.6.11",
  "axios": "^1.6.2",
  "dotenv": "^16.3.1",
  "joi": "^17.11.0",
  "winston": "^3.11.0"
}
```

## 🔄 Service Communication

- **Message Queue**: RabbitMQ / Kafka
- **Direct HTTP**: REST API calls
- **Real-time**: WebSocket / Socket.io
- **Event Bus**: Redis Pub/Sub

## 🔒 Security

- Service-to-service authentication
- API rate limiting
- Input validation (Joi)
- Error handling
- Logging & monitoring

## 📊 Monitoring

- Winston logging
- Prometheus metrics
- Grafana dashboards
- ELK Stack integration

## 🧪 Testing

```bash
npm test
npm run test:coverage
```

## 🚀 Deployment

```bash
# Docker build
docker build -t notification-service:latest .

# Docker Compose
docker-compose up -d
```
