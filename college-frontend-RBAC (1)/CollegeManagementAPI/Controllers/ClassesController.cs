using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CollegeManagementAPI.ExistingData;

namespace CollegeManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ClassesController : ControllerBase
    {
        private readonly ExistingCollegeDbContext _context;

        public ClassesController(ExistingCollegeDbContext context)
        {
            _context = context;
        }

        // GET: api/Classes
        [HttpGet]
        public async Task<IActionResult> GetClasses()
        {
            var classes = await _context.Classes
                .Select(c => new
                {
                    classId = c.ClassId,
                    className = c.ClassName,
                    subject = c.Subject
                })
                .ToListAsync();

            return Ok(classes);
        }
    }
}