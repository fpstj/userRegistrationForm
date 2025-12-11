// ProjectNameDataService/DataContracts/UserDto.cs
// DTOs = Data Transfer Objects (what frontend sends/receives)

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace userRegistrationDataService.DataContracts
{
    // What frontend SENDS when creating user
    public class CreateUserRequest
    {
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
    }

    // What frontend RECEIVES back when creating user
    public class UserResponse
    {
        public int Id { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}

// WHY separate from Model: 
// - Model has database-specific stuff (navigation properties, keys)
// - DTO has only what API needs (no sensitive data like passwords)
// - Frontend doesn't need to know database structure
