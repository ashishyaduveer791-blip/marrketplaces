# Contributing Guidelines

## 👥 How to Contribute

We appreciate all contributions! Please follow these guidelines.

## 📋 Before You Start

1. Fork the repository
2. Create a new branch
3. Set up development environment
4. Read DEVELOPMENT.md

## 🔄 Development Workflow

### Create Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### Make Changes
- Follow code style guidelines
- Write tests
- Update documentation
- Keep commits atomic

### Test Locally
```bash
docker-compose up -d
# Run tests
```

### Submit Pull Request
- Provide clear description
- Reference related issues
- Ensure CI/CD passes

## 🎨 Code Style

### Python
- Follow PEP 8
- Use type hints
- Max line length: 88
- Run: `black backend/`

### JavaScript/TypeScript
- Use ESLint
- Format with Prettier
- Use camelCase

### Dart
- Follow Dart style guide
- Run: `dart format lib/`

## ✅ PR Checklist

- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] Commit messages clear
- [ ] CI/CD passes

## 🐛 Bug Report

Include:
- Clear description
- Steps to reproduce
- Expected vs actual
- Screenshots/logs
- Environment details

## 💡 Feature Request

Include:
- Clear description
- Use case/motivation
- Proposed solution
- Alternatives

## Thank You!

Thank you for contributing!
