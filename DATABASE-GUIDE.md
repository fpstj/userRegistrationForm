# Database Configuration Guide

## 📊 Two Database Setups

### 1. **Local Testing Database (Development)**

- Uses SQL Server LocalDB (comes with Visual Studio)
- Automatically used when debugging (F5)
- Database: `UserRegistrationDb_Dev`
- Safe for testing - won't affect real data

### 2. **Production Database (Real)**

- Your actual SQL Server database
- Database: `UserRegistrationDb`
- Contains real user data

---

## 🔧 Setup Instructions

### Local Testing Database (Already Configured)

The development database is ready to use. Just run migrations:

```powershell
# Stop debugger first (Shift+F5), then:
cd c:\Users\stoja\Projects\userRegistration\userRegistration.Server\userRegistration

# Create migration
dotnet ef migrations add InitialCreate --project ..\userRegistrationDatabase\userRegistration.Database.csproj

# Create local test database
dotnet ef database update --project ..\userRegistrationDatabase\userRegistration.Database.csproj
```

Now press F5 - uses the local test database automatically!

---

### Production Database Setup

1. **Update Connection String** in `appsettings.json`:

```json
"ProductionConnection": "Server=YOUR_SERVER_NAME;Database=UserRegistrationDb;User Id=YOUR_USERNAME;Password=YOUR_PASSWORD;TrustServerCertificate=True"
```

Replace:

- `YOUR_SERVER_NAME` - e.g., `localhost`, `.\SQLEXPRESS`, or remote server IP
- `YOUR_USERNAME` - SQL Server username
- `YOUR_PASSWORD` - SQL Server password

**Or use Windows Authentication:**

```json
"ProductionConnection": "Server=YOUR_SERVER_NAME;Database=UserRegistrationDb;Trusted_Connection=True;TrustServerCertificate=True"
```

2. **Create/Update Production Database**:

```powershell
# Use production connection
$env:ASPNETCORE_ENVIRONMENT="Production"

# Apply migrations to production database
dotnet ef database update --project ..\userRegistrationDatabase\userRegistration.Database.csproj --connection "YOUR_PRODUCTION_CONNECTION_STRING"
```

---

## 🚀 How to Switch Between Databases

### Method 1: Environment-Based (Automatic)

**Development (Local Testing):**

- Press F5 in Visual Studio → Uses `UserRegistrationDb_Dev`
- Defined in `appsettings.Development.json`

**Production (Real Database):**

- Change launch profile environment variable:
  1. Right-click project → Properties → Debug → Launch Profiles
  2. Change `ASPNETCORE_ENVIRONMENT` from `Development` to `Production`
  3. Press F5 → Uses production connection

### Method 2: Connection String Switch

Add this to `launchSettings.json` for easy switching:

```json
"Production": {
  "commandName": "Project",
  "launchBrowser": true,
  "launchUrl": "http://localhost:3000",
  "applicationUrl": "https://localhost:7215;http://localhost:5243",
  "environmentVariables": {
    "ASPNETCORE_ENVIRONMENT": "Production"
  }
}
```

---

## 📝 Migrations & Updates

### Add a New Migration (when you change database models):

```powershell
cd c:\Users\stoja\Projects\userRegistration\userRegistration.Server\userRegistration

# Create migration
dotnet ef migrations add MigrationName --project ..\userRegistrationDatabase\userRegistration.Database.csproj
```

### Update Local Test Database:

```powershell
dotnet ef database update --project ..\userRegistrationDatabase\userRegistration.Database.csproj
```

### Update Production Database:

```powershell
# Option 1: With environment variable
$env:ASPNETCORE_ENVIRONMENT="Production"
dotnet ef database update --project ..\userRegistrationDatabase\userRegistration.Database.csproj

# Option 2: With explicit connection string
dotnet ef database update --project ..\userRegistrationDatabase\userRegistration.Database.csproj --connection "YOUR_PRODUCTION_CONNECTION_STRING"
```

---

## 🔍 View Database in Visual Studio

### Local Test Database:

1. View → SQL Server Object Explorer
2. Expand `(localdb)\MSSQLLocalDB`
3. Expand `Databases` → `UserRegistrationDb_Dev`
4. Right-click table → View Data

### Production Database:

1. View → SQL Server Object Explorer
2. Click "Add SQL Server"
3. Enter your production server details
4. Browse tables and data

---

## 💡 Best Practices

1. **Always test on local database first** before touching production
2. **Backup production database** before applying migrations
3. Use **Development** environment for local testing (F5 in VS)
4. Use **Production** environment only when deploying/testing real data
5. **Never commit** production passwords to source control

---

## 📂 Configuration Files

- `appsettings.json` - Base config + production connection template
- `appsettings.Development.json` - Local testing database (used when debugging)
- `launchSettings.json` - Controls which environment Visual Studio uses

---

## 🎯 Quick Reference

| Task            | Command                              |
| --------------- | ------------------------------------ |
| Test locally    | Press F5 (uses dev database)         |
| Add migration   | `dotnet ef migrations add Name`      |
| Update local DB | `dotnet ef database update`          |
| Update prod DB  | Set env to Production, then update   |
| View local data | SQL Server Object Explorer → localdb |
