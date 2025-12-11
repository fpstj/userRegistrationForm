# User Registration App - Quick Start Guide

## 🚀 Running the Application

### Method 1: Press F5 in Visual Studio (Automatic - RECOMMENDED)

1. Open `userRegistration.sln` in Visual Studio
2. Press **F5** (or click the green Play button)
3. **That's it!** Both frontend and backend will start automatically
   - Frontend: http://localhost:3000 (React app)
   - Backend: https://localhost:7215 (API with Swagger at /swagger)

### Method 2: Manual Start (if needed)

```powershell
# Terminal 1 - Start Frontend
cd c:\Users\stoja\Projects\userRegistration\userRegistration.Client
npm run dev

# Terminal 2 - Start Backend
cd c:\Users\stoja\Projects\userRegistration\userRegistration.Server\userRegistration
dotnet run
```

## 📁 Project Structure

```
userRegistration/
├── userRegistration.Client/          # React Frontend (Vite)
│   ├── src/
│   ├── .env                          # API URL: https://localhost:7215
│   └── package.json
│
└── userRegistration.Server/          # .NET Backend
    ├── userRegistration/             # API Project
    │   ├── Program.cs                # Main configuration
    │   ├── Controllers/              # API endpoints
    │   └── start-frontend.ps1        # Auto-starts frontend
    │
    ├── userRegistrationDatabase/     # EF Core Models
    └── userRegistrationDataService/  # Business Logic
```

## 🔧 How It Works (Behind the Scenes)

When you press F5:

1. Visual Studio builds the backend
2. A PowerShell script checks if frontend is running on port 3000
3. If not running, it opens a new window and starts `npm run dev`
4. Backend starts on https://localhost:7215
5. Browser opens to http://localhost:3000 (your React app)

## 🌐 URLs

- **Frontend (React)**: http://localhost:3000
- **Backend API**: https://localhost:7215
- **Swagger UI**: https://localhost:7215/swagger

## 📝 Environment Files

- `.env` - Used when running with backend (F5)

  ```
  VITE_API_URL=https://localhost:7215
  ```

- `.env.development` - Used with `npm run dev`

  ```
  VITE_API_URL=https://localhost:7215
  ```

- `.env.local` - For frontend-only development
  ```
  VITE_API_URL=http://localhost:3000/mock-api
  ```

## 🛠️ Key Configuration Files

- `userRegistration.Server.csproj` - Has build target to start frontend
- `start-frontend.ps1` - Script that launches Vite dev server
- `launchSettings.json` - Configured to open frontend URL
- `Program.cs` - CORS configured for localhost:3000

## 💡 Tips

- Frontend PowerShell window stays open after stopping debugger
- No need to manually start frontend on subsequent F5 presses
- Can still access Swagger at https://localhost:7215/swagger
- Backend has CORS enabled for localhost:3000 and localhost:5173

## 🔄 Package Versions

All packages using version **8.0.11** for compatibility:

- Microsoft.EntityFrameworkCore
- Microsoft.EntityFrameworkCore.SqlServer
- Microsoft.EntityFrameworkCore.Tools

---

**That's it! Just press F5 and everything works! 🎉**
