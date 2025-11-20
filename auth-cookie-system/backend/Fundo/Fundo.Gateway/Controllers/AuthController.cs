using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Fundo.Gateway.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        public record PhoneLoginRequest(string Phone, string Otp);
        public record AdminLoginRequest(string Email, string Password);

        [HttpPost("login/phone")]
        public async Task<IActionResult> LoginPhone([FromBody] PhoneLoginRequest request)
        {
            if (request.Phone == "1234567890" && request.Otp == "1234")
            {
                await SignIn("NextJS User", "User");
                return Ok(new { message = "Success" });
            }
            return Unauthorized();
        }

        [HttpPost("login/admin")]
        public async Task<IActionResult> LoginAdmin([FromBody] AdminLoginRequest request)
        {
            if (request.Email == "admin@test.com" && request.Password == "admin123")
            {
                await SignIn("Super Admin", "Admin");
                return Ok(new { message = "Success" });
            }
            return Unauthorized();
        }

        [HttpGet("session")]
        public IActionResult GetSession()
        {
            if (User.Identity?.IsAuthenticated != true) return Ok(new { isAuthenticated = false });
            return Ok(new { isAuthenticated = true, user = User.Identity.Name, role = User.FindFirst("Role")?.Value });
        }

        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return Ok(new { message = "Logged out" });
        }

        private async Task SignIn(string user, string role)
        {
            var claims = new List<Claim> { new(ClaimTypes.Name, user), new("Role", role) };
            var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
            await HttpContext.SignInAsync(new ClaimsPrincipal(identity), new AuthenticationProperties { IsPersistent = true });
        }
    }
}
