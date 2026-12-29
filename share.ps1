# EduHyper-RAG One-Click Public Share Script
# Builds the frontend, serves both UI + API from FastAPI on port 8000,
# and opens a free public HTTPS Cloudflare Tunnel so anyone can access it via link.

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ProjectRoot

Write-Host "`n[1/3] Building React frontend for production..." -ForegroundColor Cyan
Set-Location "$ProjectRoot\frontend"
npm run build
Set-Location $ProjectRoot

# Choose Python executable with dependencies installed
$PythonExe = "C:\Users\hp\AppData\Local\Python\pythoncore-3.14-64\python.exe"
if (-not (Test-Path $PythonExe)) {
    $PythonExe = "python"
}

Write-Host "`n[2/3] Checking port 8000..." -ForegroundColor Cyan
$existing = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue
if (-not $existing) {
    Write-Host "Starting EduHyper-RAG server on http://127.0.0.1:8000 ..." -ForegroundColor Green
    Start-Process -FilePath $PythonExe `
        -ArgumentList "-m", "uvicorn", "backend.app.main:app", "--host", "127.0.0.1", "--port", "8000" `
        -WorkingDirectory $ProjectRoot `
        -WindowStyle Minimized
    Start-Sleep -Seconds 5
} else {
    Write-Host "Server already listening on port 8000." -ForegroundColor Yellow
}

# Locate or download cloudflared
$Cloudflared = "$ProjectRoot\cloudflared.exe"
if (-not (Test-Path $Cloudflared)) {
    $inPath = Get-Command cloudflared -ErrorAction SilentlyContinue
    if ($inPath) {
        $Cloudflared = $inPath.Source
    } else {
        Write-Host "`nDownloading Cloudflare Tunnel client..." -ForegroundColor Cyan
        Invoke-WebRequest -Uri "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe" -OutFile $Cloudflared
    }
}

Write-Host "`n[3/3] Opening public HTTPS link (Ctrl+C to stop)..." -ForegroundColor Cyan
Write-Host "Share the https://*.trycloudflare.com URL shown below with anyone!`n" -ForegroundColor Green
& $Cloudflared tunnel --url http://127.0.0.1:8000
