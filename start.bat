@echo off
REM =============================================================================
REM NEFREX - System Startup Script (Windows Batch)
REM =============================================================================
REM This script launches the PowerShell startup script
REM =============================================================================

echo.
echo ========================================
echo    NEFREX System Startup
echo ========================================
echo.

powershell -ExecutionPolicy Bypass -File "%~dp0start.ps1"

pause
