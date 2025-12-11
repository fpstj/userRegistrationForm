# Check if Vite dev server is already running
$viteProcess = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue

if (-not $viteProcess) {
    Write-Host "Starting Vite dev server..." -ForegroundColor Green
    
    # Determine client path relative to script location
    $scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
    $clientPath = Resolve-Path (Join-Path $scriptDir "..\..\userRegistration.Client")
    
    Write-Host "Client path: $clientPath" -ForegroundColor Cyan
    
    if (Test-Path $clientPath) {
        Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$clientPath'; Write-Host 'Starting frontend on port 3000...' -ForegroundColor Green; npm run dev" -WindowStyle Normal
        Write-Host "Frontend starting in new window..." -ForegroundColor Green
    } else {
        Write-Host "ERROR: Client path not found: $clientPath" -ForegroundColor Red
    }
} else {
    Write-Host "Vite dev server already running on port 3000" -ForegroundColor Yellow
}
