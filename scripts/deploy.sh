# Deploy script for local testing
#!/bin/bash

set -e

echo "🚀 Starting Marketplace Deployment"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Check Docker
if ! command -v docker &> /dev/null; then
    echo -e "${RED}Docker is not installed${NC}"
    exit 1
fi

echo -e "${YELLOW}Building Docker images...${NC}"
docker-compose build

echo -e "${YELLOW}Starting services...${NC}"
docker-compose up -d

echo -e "${YELLOW}Waiting for services to be ready...${NC}"
sleep 10

echo -e "${YELLOW}Checking service health...${NC}"
curl -f http://localhost:8000/health || echo "API not ready yet"
curl -f http://localhost:3000/health || echo "Notification service not ready yet"

echo ""
echo -e "${GREEN}✓ Deployment complete!${NC}"
echo ""
echo "Services available at:"
echo -e "  ${GREEN}API${NC}: http://localhost:8000"
echo -e "  ${GREEN}API Docs${NC}: http://localhost:8000/docs"
echo -e "  ${GREEN}Notifications${NC}: http://localhost:3000"
echo -e "  ${GREEN}AI Layer${NC}: http://localhost:8001"
echo -e "  ${GREEN}PostgreSQL${NC}: localhost:5432"
echo -e "  ${GREEN}MongoDB${NC}: localhost:27017"
echo -e "  ${GREEN}Redis${NC}: localhost:6379"
echo ""
