# PowerShell script to update MySQL password in config files
# Usage: .\update-config.ps1 -Password "your_password"

param(
    [Parameter(Mandatory=$true)]
    [string]$Password
)

$configPath = "config\config.json"
$envPath = ".env"

Write-Host "Updating MySQL password in configuration files..." -ForegroundColor Yellow

# Update config.json
if (Test-Path $configPath) {
    $config = Get-Content $configPath | ConvertFrom-Json
    $config.development.password = $Password
    $config.test.password = $Password
    $config | ConvertTo-Json -Depth 10 | Set-Content $configPath
    Write-Host "✓ Updated config.json" -ForegroundColor Green
} else {
    Write-Host "✗ config.json not found" -ForegroundColor Red
}

# Update .env
if (Test-Path $envPath) {
    $envContent = Get-Content $envPath
    $updatedEnv = $envContent -replace '^DB_PASSWORD=.*', "DB_PASSWORD=$Password"
    $updatedEnv | Set-Content $envPath
    Write-Host "✓ Updated .env" -ForegroundColor Green
} else {
    Write-Host "✗ .env not found" -ForegroundColor Red
}

Write-Host "`nConfiguration updated! Try running: npm run migrate" -ForegroundColor Cyan





