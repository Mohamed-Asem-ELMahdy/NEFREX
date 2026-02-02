#!/bin/bash

# =============================================================================
# NEFREX - System Startup Script
# =============================================================================
# This script starts all components of the NEFREX system:
# - PostgreSQL database (checks if running)
# - Django backend server
# - React/Vite frontend development server
# =============================================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Get the directory where the script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}   NEFREX System Startup Script${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# -----------------------------------------------------------------------------
# Function to check if a command exists
# -----------------------------------------------------------------------------
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# -----------------------------------------------------------------------------
# Function to check if a port is in use
# -----------------------------------------------------------------------------
port_in_use() {
    lsof -i:"$1" >/dev/null 2>&1 || netstat -tuln 2>/dev/null | grep -q ":$1 "
}

# -----------------------------------------------------------------------------
# Check prerequisites
# -----------------------------------------------------------------------------
echo -e "${YELLOW}[1/5] Checking prerequisites...${NC}"

# Check for Python
if command_exists python3; then
    PYTHON_CMD="python3"
elif command_exists python; then
    PYTHON_CMD="python"
else
    echo -e "${RED}Error: Python is not installed${NC}"
    exit 1
fi
echo -e "  ${GREEN}✓${NC} Python found: $($PYTHON_CMD --version)"

# Check for Node.js
if ! command_exists node; then
    echo -e "${RED}Error: Node.js is not installed${NC}"
    exit 1
fi
echo -e "  ${GREEN}✓${NC} Node.js found: $(node --version)"

# Check for npm
if ! command_exists npm; then
    echo -e "${RED}Error: npm is not installed${NC}"
    exit 1
fi
echo -e "  ${GREEN}✓${NC} npm found: $(npm --version)"

echo ""

# -----------------------------------------------------------------------------
# Check PostgreSQL
# -----------------------------------------------------------------------------
echo -e "${YELLOW}[2/5] Checking PostgreSQL...${NC}"

if port_in_use 5432; then
    echo -e "  ${GREEN}✓${NC} PostgreSQL is running on port 5432"
else
    echo -e "  ${YELLOW}!${NC} PostgreSQL doesn't appear to be running on port 5432"
    echo -e "  ${YELLOW}!${NC} Please start PostgreSQL manually before continuing"
    echo ""
    read -p "Press Enter to continue anyway, or Ctrl+C to exit..."
fi

echo ""

# -----------------------------------------------------------------------------
# Setup Backend
# -----------------------------------------------------------------------------
echo -e "${YELLOW}[3/5] Setting up Django backend...${NC}"

cd "$SCRIPT_DIR/backend"

# Check if virtual environment exists
if [ -d ".venv" ]; then
    echo -e "  ${GREEN}✓${NC} Virtual environment found"
    
    # Activate virtual environment
    if [ -f ".venv/bin/activate" ]; then
        source .venv/bin/activate
    elif [ -f ".venv/Scripts/activate" ]; then
        source .venv/Scripts/activate
    fi
else
    echo -e "  ${YELLOW}!${NC} Creating virtual environment..."
    $PYTHON_CMD -m venv .venv
    
    if [ -f ".venv/bin/activate" ]; then
        source .venv/bin/activate
    elif [ -f ".venv/Scripts/activate" ]; then
        source .venv/Scripts/activate
    fi
    
    echo -e "  ${YELLOW}!${NC} Installing Python dependencies..."
    pip install -r req.txt
fi

# Run migrations
echo -e "  ${YELLOW}→${NC} Running database migrations..."
$PYTHON_CMD manage.py migrate --no-input 2>/dev/null || {
    echo -e "  ${YELLOW}!${NC} Migration failed - database may not be configured"
}

echo ""

# -----------------------------------------------------------------------------
# Setup Frontend
# -----------------------------------------------------------------------------
echo -e "${YELLOW}[4/5] Setting up React frontend...${NC}"

cd "$SCRIPT_DIR/front"

# Check if node_modules exists
if [ -d "node_modules" ]; then
    echo -e "  ${GREEN}✓${NC} Node modules found"
else
    echo -e "  ${YELLOW}!${NC} Installing npm dependencies..."
    npm install
fi

echo ""

# -----------------------------------------------------------------------------
# Start Services
# -----------------------------------------------------------------------------
echo -e "${YELLOW}[5/5] Starting services...${NC}"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo -e "${YELLOW}Shutting down services...${NC}"
    kill $(jobs -p) 2>/dev/null
    exit 0
}

trap cleanup SIGINT SIGTERM

# Start Django backend
echo -e "${BLUE}Starting Django backend on http://localhost:8000${NC}"
cd "$SCRIPT_DIR/backend"
$PYTHON_CMD manage.py runserver 0.0.0.0:8000 &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 2

# -----------------------------------------------------------------------------
# TODO: Remove this static data server once the backend API is fully integrated
# This is a temporary workaround to serve static JSON data for frontend development
# -----------------------------------------------------------------------------
MAGENTA='\033[0;35m'
echo -e "${MAGENTA}Starting static data server on http://localhost:8000 (TEMPORARY)${NC}"
cd "$SCRIPT_DIR/front/src/data"
$PYTHON_CMD -m http.server 8000 --bind localhost &
DATA_SERVER_PID=$!

# Wait a moment for static data server to start
sleep 1

# Start Vite frontend
echo -e "${BLUE}Starting Vite frontend on http://localhost:5173${NC}"
cd "$SCRIPT_DIR/front"
npm run dev &
FRONTEND_PID=$!

# Return to project root
cd "$SCRIPT_DIR"

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}   All services started successfully!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "  ${BLUE}Frontend:${NC}    http://localhost:5173"
echo -e "  ${BLUE}Backend:${NC}     http://localhost:8000"
echo -e "  ${BLUE}Admin:${NC}       http://localhost:8000/admin"
echo -e "  ${MAGENTA}Static Data:${NC} http://localhost:8000 (TEMPORARY)"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop all services${NC}"
echo ""

# Wait for all processes
wait
