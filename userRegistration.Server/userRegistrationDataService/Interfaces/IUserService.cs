
// ProjectNameDataService/Interfaces/IUserService.cs
// Interface = CONTRACT that says "I promise these methods exist"

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using userRegistrationDataService.DataContracts;

namespace userRegistrationDataService.Interfaces
{
    public interface IUserService
    {
        Task<UserResponse> CreateUserAsync(CreateUserRequest request);
        Task<List<UserResponse>> GetAllUsersAsync();
        Task<UserResponse> GetUserByIdAsync(int id);
    }
}

// WHY use interfaces:
// 1. Dependency Injection (DI) - controllers depend on interface, not implementation
// 2. Testing - you can mock interfaces easily
// 3. Flexibility - swap implementations without changing controllers

// INTERVIEW TIP: "Interfaces define the contract, implementations define the behavior"
