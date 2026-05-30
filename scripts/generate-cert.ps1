# Generate self-signed certificate for HTTPS demo (Windows / OpenSSL)
$ErrorActionPreference = "Stop"

$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path

$certDir = Join-Path $projectRoot "certs"
New-Item -ItemType Directory -Force -Path $certDir | Out-Null

$keyPath = Join-Path $certDir "server.key"
$crtPath = Join-Path $certDir "server.crt"

Write-Host "Generating self-signed certificate in: $certDir" -ForegroundColor Cyan

$openssl = Get-Command openssl -ErrorAction SilentlyContinue
if (-not $openssl) {
    Write-Host ""
    Write-Host "OpenSSL not found in PATH." -ForegroundColor Red
    Write-Host "Install options:" -ForegroundColor Yellow
    Write-Host "  1. Git for Windows includes OpenSSL: use Git Bash and run scripts/generate-cert.sh"
    Write-Host "  2. Install OpenSSL: https://slproweb.com/products/Win32OpenSSL.html"
    Write-Host "  3. winget install ShiningLight.OpenSSL"
    exit 1
}

& openssl req -x509 -newkey rsa:2048 -keyout $keyPath -out $crtPath -days 365 -nodes `
    -subj "/CN=localhost/O=WiresharkDemo/C=US"

Write-Host ""
Write-Host "Done!" -ForegroundColor Green
Write-Host "  Key : $keyPath"
Write-Host "  Cert: $crtPath"
Write-Host ""
Write-Host "Start HTTPS server: npm run start:https" -ForegroundColor Cyan
