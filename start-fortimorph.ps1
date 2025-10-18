# FortiMorph App Startup Script
Write-Host "Starting FortiMorph App..." -ForegroundColor Green
Write-Host "Changing to script directory..." -ForegroundColor Yellow
Set-Location $PSScriptRoot
Write-Host "Current directory: $(Get-Location)" -ForegroundColor Yellow

# Check if package.json exists
if (-not (Test-Path "package.json")) {
    Write-Host "ERROR: package.json not found in current directory!" -ForegroundColor Red
    Write-Host "Please ensure you're running this script from the FortiMorph-Clean directory." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "package.json found. Starting Expo development server..." -ForegroundColor Cyan
npm start
