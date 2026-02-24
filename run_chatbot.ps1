# TECH-CORP AI Assistant - Launcher

# 1. Kill any existing instances
Stop-Process -Name "python" -ErrorAction SilentlyContinue
Stop-Process -Name "node" -ErrorAction SilentlyContinue

Write-Host "Starting TECH-CORP AI Assistant..." -ForegroundColor Cyan

# 2. Start Backend
Start-Process powershell -ArgumentList "-NoExit -Command python main.py" -WindowStyle Normal
Write-Host "Backend starting on http://localhost:8005" -ForegroundColor Green

# 3. Start Frontend
Set-Location tech-corp-ui
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
Start-Process powershell -ArgumentList "-NoExit -Command & 'C:\Program Files\nodejs\npm.cmd' run dev" -WindowStyle Normal
Write-Host "Frontend starting on http://localhost:5173" -ForegroundColor Green

Write-Host "`nIntegration Complete! Open your browser to http://localhost:5173" -ForegroundColor Magenta
