# =============================================================================
# NEFREX - System Startup Script (PowerShell)
# =============================================================================
# This script starts all components of the NEFREX system:
# - PostgreSQL database (checks if running)
# - Django backend server
# - React/Vite frontend development server
# =============================================================================

$ErrorActionPreference = "Stop"

# Get the directory where the script is located
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host ""
Write-Host "========================================" -ForegroundColor Blue
Write-Host "   NEFREX System Startup Script" -ForegroundColor Blue
Write-Host "========================================" -ForegroundColor Blue
Write-Host ""

# -----------------------------------------------------------------------------
# Check prerequisites
# -----------------------------------------------------------------------------
Write-Host "[1/5] Checking prerequisites..." -ForegroundColor Yellow

# Check for Python
$pythonCmd = $null
if (Get-Command python -ErrorAction SilentlyContinue) {
    $pythonCmd = "python"
    $pythonVersion = & python --version 2>&1
    Write-Host "  ✓ Python found: $pythonVersion" -ForegroundColor Green
} elseif (Get-Command py -ErrorAction SilentlyContinue) {
    $pythonCmd = "py"
    $pythonVersion = & py --version 2>&1
    Write-Host "  ✓ Python found: $pythonVersion" -ForegroundColor Green
} else {
    Write-Host "  ✗ Python is not installed" -ForegroundColor Red
    exit 1
}

# Check for Node.js
if (Get-Command node -ErrorAction SilentlyContinue) {
    $nodeVersion = & node --version 2>&1
    Write-Host "  ✓ Node.js found: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "  ✗ Node.js is not installed" -ForegroundColor Red
    exit 1
}

# Check for npm
if (Get-Command npm -ErrorAction SilentlyContinue) {
    $npmVersion = & npm --version 2>&1
    Write-Host "  ✓ npm found: $npmVersion" -ForegroundColor Green
} else {
    Write-Host "  ✗ npm is not installed" -ForegroundColor Red
    exit 1
}

Write-Host ""

# -----------------------------------------------------------------------------
# Check PostgreSQL
# -----------------------------------------------------------------------------
Write-Host "[2/5] Checking PostgreSQL..." -ForegroundColor Yellow

$pgService = Get-Service -Name "*postgres*" -ErrorAction SilentlyContinue
if ($pgService -and $pgService.Status -eq "Running") {
    Write-Host "  ✓ PostgreSQL service is running" -ForegroundColor Green
} else {
    $tcpCheck = Test-NetConnection -ComputerName localhost -Port 5432 -WarningAction SilentlyContinue -ErrorAction SilentlyContinue
    if ($tcpCheck.TcpTestSucceeded) {
        Write-Host "  ✓ PostgreSQL is running on port 5432" -ForegroundColor Green
    } else {
        Write-Host "  ! PostgreSQL doesn't appear to be running on port 5432" -ForegroundColor Yellow
        Write-Host "  ! Please start PostgreSQL manually before continuing" -ForegroundColor Yellow
        Write-Host ""
        Read-Host "Press Enter to continue anyway, or Ctrl+C to exit"
    }
}

Write-Host ""

# -----------------------------------------------------------------------------
# Setup Backend
# -----------------------------------------------------------------------------
Write-Host "[3/5] Setting up Django backend..." -ForegroundColor Yellow

Set-Location "$ScriptDir\backend"

# Check if virtual environment exists
if (Test-Path ".venv") {
    Write-Host "  ✓ Virtual environment found" -ForegroundColor Green
} else {
    Write-Host "  ! Creating virtual environment..." -ForegroundColor Yellow
    & $pythonCmd -m venv .venv
    
    Write-Host "  ! Installing Python dependencies..." -ForegroundColor Yellow
    & ".venv\Scripts\pip.exe" install -r req.txt
}

# Activate virtual environment for migrations
$env:VIRTUAL_ENV = "$ScriptDir\backend\.venv"
$venvPython = "$ScriptDir\backend\.venv\Scripts\python.exe"

# Run migrations
Write-Host "  → Running database migrations..." -ForegroundColor Yellow
try {
    & $venvPython manage.py migrate --no-input 2>$null
    Write-Host "  ✓ Migrations complete" -ForegroundColor Green
} catch {
    Write-Host "  ! Migration failed - database may not be configured" -ForegroundColor Yellow
}

Write-Host ""

# -----------------------------------------------------------------------------
# Setup Frontend
# -----------------------------------------------------------------------------
Write-Host "[4/5] Setting up React frontend..." -ForegroundColor Yellow

Set-Location "$ScriptDir\front"

# Check if node_modules exists
if (Test-Path "node_modules") {
    Write-Host "  ✓ Node modules found" -ForegroundColor Green
} else {
    Write-Host "  ! Installing npm dependencies..." -ForegroundColor Yellow
    & npm install
}

Write-Host ""

# -----------------------------------------------------------------------------
# Start Services
# -----------------------------------------------------------------------------
Write-Host "[5/5] Starting services..." -ForegroundColor Yellow
Write-Host ""

# Array to store process IDs for cleanup
$script:childProcesses = @()

# Start Django backend in a new terminal
Write-Host "Starting Django backend on http://localhost:8000" -ForegroundColor Blue
$backendProc = Start-Process powershell -ArgumentList "-NoExit", "-ExecutionPolicy", "Bypass", "-Command", "Set-Location '$ScriptDir\backend'; & '$venvPython' manage.py runserver 0.0.0.0:8000" -PassThru
$script:childProcesses += $backendProc

# Wait a moment for backend to start
Start-Sleep -Seconds 2

# -----------------------------------------------------------------------------
# TODO: Remove this static data server once the backend API is fully integrated
# This is a temporary workaround to serve static JSON data for frontend development
# -----------------------------------------------------------------------------
Write-Host "Starting static data server on http://localhost:8000 (TEMPORARY)" -ForegroundColor Magenta
$dataProc = Start-Process powershell -ArgumentList "-NoExit", "-ExecutionPolicy", "Bypass", "-Command", "Set-Location '$ScriptDir\front\src\data'; python -m http.server 8000 --bind localhost" -PassThru
$script:childProcesses += $dataProc

# Wait a moment for static data server to start
Start-Sleep -Seconds 1

# Start Vite frontend in a new terminal
Write-Host "Starting Vite frontend on http://localhost:5173" -ForegroundColor Blue
$frontendProc = Start-Process powershell -ArgumentList "-NoExit", "-ExecutionPolicy", "Bypass", "-Command", "Set-Location '$ScriptDir\front'; npm run dev" -PassThru
$script:childProcesses += $frontendProc

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   All services started successfully!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "  Frontend:    http://localhost:5173" -ForegroundColor Cyan
Write-Host "  Backend:     http://localhost:8000" -ForegroundColor Cyan
Write-Host "  Admin:       http://localhost:8000/admin" -ForegroundColor Cyan
Write-Host "  Static Data: http://localhost:8000 (TEMPORARY)" -ForegroundColor Magenta
Write-Host ""
Write-Host "Type 'q' + Enter to stop all services" -ForegroundColor Yellow
Write-Host ""

# Return to project root
Set-Location $ScriptDir

# Cleanup function - use taskkill for faster termination
function Stop-AllServices {
    Write-Host ""
    Write-Host "Shutting down services..." -ForegroundColor Yellow
    
    foreach ($proc in $script:childProcesses) {
        if ($proc -and !$proc.HasExited) {
            # taskkill /T kills the entire process tree, /F forces it
            taskkill /PID $($proc.Id) /T /F 2>$null | Out-Null
        }
    }
    
    Write-Host "All services stopped." -ForegroundColor Green
}

# Wait for q+Enter
try {
    while ($true) {
        $userInput = Read-Host
        if ($userInput -eq 'q') {
            break
        }
    }
}
finally {
    Stop-AllServices
}
