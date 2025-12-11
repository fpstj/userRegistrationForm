// ProjectNameDatabase/ApplicationDbContext.cs
// This is the BRIDGE between C# and SQL Server

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using userRegistrationDatabase.Models;

namespace userRegistrationDatabase
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        // Add your tables here as DbSets
        public DbSet<User> Users { get; set; }

        // Optional: Configure table relationships, constraints
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Example: Make email unique
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();
        }
    }
}

// WHY: DbContext is how EF Core knows about your tables
// WHAT HAPPENS: When you add DbSet<User>, EF creates a "Users" table in SQL
// NOTE: After this, run migration: Add-Migration AddUserTable, Update-Database