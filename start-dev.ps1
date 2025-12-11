# Start both frontend and backend in development mode

Write-Host "Starting User Registration App..." -ForegroundColor Green

# Start frontend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\userRegistration.Client'; npm run dev"

# Wait a moment for frontend to initialize
Start-Sleep -Seconds 2

# Start backend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\userRegistration.Server\userRegistration'; dotnet run"

Write-Host "`nBoth services starting..." -ForegroundColor Green
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Backend API: https://localhost:7215" -ForegroundColor Cyan
Write-Host "`nPress any key to close this window..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
