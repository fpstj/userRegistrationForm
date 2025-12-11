// ProjectName/Program.cs
// This is where you WIRE EVERYTHING TOGETHER

using Microsoft.EntityFrameworkCore;
using userRegistrationDatabase;
using userRegistrationDataService.Interfaces;
using userRegistrationDataService.Services;

var builder = WebApplication.CreateBuilder(args);

// 1. Register DbContext (connects to SQL Server)
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        sqlServerOptionsAction: sqlOptions =>
        {
            sqlOptions.EnableRetryOnFailure(
                maxRetryCount: 5,
                maxRetryDelay: TimeSpan.FromSeconds(30),
                errorNumbersToAdd: null);
        })
);

// 2. Register your services (Dependency Injection)
builder.Services.AddScoped<IUserService, UserService>();
// AddScoped = one instance per HTTP request
// AddTransient = new instance every time
// AddSingleton = one instance for entire application lifetime

// 3. Add controllers
builder.Services.AddControllers();

// 4. Add CORS (so frontend can call API)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "http://localhost:5173") // Your React app
                  .AllowAnyHeader()
                  .AllowAnyMethod();
    });
});

// 5. Add Swagger/OpenAPI support ← THIS WAS MISSING!
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Auto-create database on startup
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
    db.Database.EnsureCreated(); // Creates database if it doesn't exist
}

// Configure middleware pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowFrontend");
app.UseAuthorization();
app.MapControllers();

app.Run();

// INTERVIEW TIP: "Dependency Injection allows loose coupling. 
// The controller doesn't create UserService - the DI container does."