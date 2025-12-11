// ProjectName/Controllers/UserController.cs
// Controllers = API ENDPOINTS that frontend calls

using Microsoft.AspNetCore.Mvc;
using userRegistrationDataService.DataContracts;
using userRegistrationDataService.Interfaces;

namespace ProjectName.Controllers
{
    [ApiController]
    [Route("api/[controller]")] // Creates route: /api/user
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;

        // Service gets injected by DI container
        public UserController(IUserService userService)
        {
            _userService = userService;
        }

        // POST /api/user
        [HttpPost]
        public async Task<ActionResult<UserResponse>> CreateUser([FromBody] CreateUserRequest request)
        {
            try
            {
                var user = await _userService.CreateUserAsync(request);
                return CreatedAtAction(nameof(GetUserById), new { id = user.Id }, user);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        // GET /api/user
        [HttpGet]
        public async Task<ActionResult<List<UserResponse>>> GetAllUsers()
        {
            var users = await _userService.GetAllUsersAsync();
            return Ok(users);
        }

        // GET /api/user/5
        [HttpGet("{id}")]
        public async Task<ActionResult<UserResponse>> GetUserById(int id)
        {
            var user = await _userService.GetUserByIdAsync(id);
            if (user == null)
                return NotFound();

            return Ok(user);
        }
    }
}

// THE THREE PARTS OF API:
// 1. Route ([Route], [HttpPost], [HttpGet]) - defines the URL
// 2. Parameters ([FromBody], [FromRoute]) - where data comes from
// 3. Return type (ActionResult<T>) - what frontend gets back

// INTERVIEW GOLD: "Controller is thin - just routes requests to services"