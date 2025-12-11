// ProjectNameDataService/Services/UserService.cs
// This is where BUSINESS LOGIC lives

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using userRegistrationDatabase;
using userRegistrationDatabase.Models;
using userRegistrationDataService.DataContracts;
using userRegistrationDataService.Interfaces;

namespace userRegistrationDataService.Services
{
    public class UserService : IUserService
    {
        private readonly ApplicationDbContext _context;
        public UserService(ApplicationDbContext context)
        {
            _context = context;
        }
        public async Task<UserResponse> CreateUserAsync(CreateUserRequest request)
        {
            // Map DTO to Model
            var user = new userRegistrationDatabase.Models.User
            {
                FirstName = request.FirstName,
                LastName = request.LastName,
                Email = request.Email,
                CreatedAt = DateTime.UtcNow
            };

            // Add to database
            _context.Users.Add(user);
            await _context.SaveChangesAsync(); // THIS actually writes to SQL

            // Map Model back to DTO
            return new UserResponse
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                CreatedAt = user.CreatedAt
            };
        }

        public Task<List<UserResponse>> GetAllUsersAsync()
        {
            throw new NotImplementedException();
        }

        public async Task<UserResponse> GetUserByIdAsync(int id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return null;

            return new UserResponse
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                CreatedAt = user.CreatedAt
            };
        }
    }
}

// KEY CONCEPTS:
// - _context.Users.Add() stages the change
// - SaveChangesAsync() commits to database
// - Always map Model ↔ DTO (never expose Models to API)