# Runs both backend (FastAPI) and frontend (Angular) with one command
# Usage (PowerShell):
#   powershell -ExecutionPolicy Bypass -File .\run_all.ps1

$ErrorActionPreference = 'Stop'

function Ensure-BackendVenv {
  $backendDir = Join-Path $PSScriptRoot 'backend'
  $venvPath = Join-Path $backendDir '.venv'
  $pythonExe = Join-Path $venvPath 'Scripts/python.exe'

  if (-not (Test-Path $pythonExe)) {
    Write-Host 'Creating virtual environment for backend...' -ForegroundColor Cyan
    Push-Location $backendDir
    try {
      py -3 -m venv .venv
      & $pythonExe -m pip install --upgrade pip
      & $pythonExe -m pip install -r requirements.txt
    }
    finally {
      Pop-Location
    }
  } else {
    # Optionally ensure deps; keep fast for repeated runs
    Write-Host 'Backend virtual environment exists.' -ForegroundColor Green
  }
}

function Start-Backend {
  $backendDir = Join-Path $PSScriptRoot 'backend'
  $pythonExe = Join-Path $backendDir '.venv/Scripts/python.exe'
  $args = '-m uvicorn main:app --reload --host 0.0.0.0 --port 8000'
  Write-Host 'Starting FastAPI backend on http://localhost:8000 ...' -ForegroundColor Yellow
  Start-Process -FilePath $pythonExe -ArgumentList $args -WorkingDirectory $backendDir -WindowStyle Normal
}

function Start-Frontend {
  $frontendDir = Join-Path $PSScriptRoot 'frontend/academy-angular'
  # Ensure Angular runs without prompts
  $env:NG_CLI_ANALYTICS = 'false'
  Write-Host 'Starting Angular frontend on http://localhost:4200 ...' -ForegroundColor Yellow
  Start-Process -FilePath 'npm' -ArgumentList 'start' -WorkingDirectory $frontendDir -WindowStyle Normal
}

try {
  Ensure-BackendVenv
  Start-Backend
  Start-Frontend
  Write-Host "Both servers are starting in separate windows:" -ForegroundColor Green
  Write-Host "  - Backend: http://localhost:8000" -ForegroundColor Green
  Write-Host "  - Frontend: http://localhost:4200" -ForegroundColor Green
}
catch {
  Write-Error $_
  exit 1
}
