# Development Guide

## 🚀 Quick Start

### Prerequisites
- Git
- Docker & Docker Compose
- Python 3.10+
- Node.js 18+
- Flutter SDK

### Setup

```bash
git clone https://github.com/ashishyaduveer791-blip/marrketplaces.git
cd marrketplaces
cp .env.example .env
docker-compose up -d
```

## 📝 Development Workflow

1. Create feature branch: `git checkout -b feature/name`
2. Make changes
3. Run tests
4. Submit PR
5. Code review
6. Merge to main

## 📂 Project Structure

```
marrketplaces/
├── frontend/              # Flutter app
├── backend/               # FastAPI main service
├── microservices/         # Node.js services
├── ai-layer/              # ML/AI models
├── database/              # Schema & migrations
├── infrastructure/        # Docker, K8s, Cloud
├── docs/                  # Documentation
└── .env.example           # Environment template
```

## 🔧 Common Tasks

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
flutter pub get
flutter run
```

### Microservices
```bash
cd microservices/notification-service
npm install
npm run dev
```

## 🧪 Testing

```bash
# Backend
cd backend && pytest

# Frontend
cd frontend && flutter test

# Microservices
cd microservices && npm test
```

## 📋 Git Conventions

**Branch naming**:
- `feature/{name}` - New features
- `fix/{issue}` - Bug fixes
- `docs/{name}` - Documentation

**Commit format**:
```
{type}({scope}): {subject}

{body}

Fixes #{issue}
```

## 🔍 Code Quality

```bash
# Python
flake8 backend/
black backend/

# Node.js
eslint microservices/
prettier --check microservices/

# Dart
dart analyze frontend/
```
