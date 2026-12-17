
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CollegeManagementAPI.ExistingData;
using CollegeManagementAPI.ExistingModels;

namespace CollegeManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        private readonly ExistingCollegeDbContext _context;

        public StudentsController(ExistingCollegeDbContext context)
        {
            _context = context;
        }

        // GET: api/Students
        // Database se tamam students load karna
        [HttpGet]
        public async Task<IActionResult> GetStudents()
        {
            var students = await _context.Students.ToListAsync();

            return Ok(students);
        }
        [HttpPost]
        public async Task<IActionResult> AddStudent(
            [FromBody] AddStudentRequest dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name) ||
                string.IsNullOrWhiteSpace(dto.Email) ||
                string.IsNullOrWhiteSpace(dto.ClassName) ||
                string.IsNullOrWhiteSpace(dto.Gender) ||
                string.IsNullOrWhiteSpace(dto.Phone))
            {
                return BadRequest(
                    "Name, Email, Class, Gender and Phone are required.");
            }

            var email = dto.Email.Trim().ToLower();

            var emailExists = await _context.Students
                .AnyAsync(s => s.Email != null &&
                    s.Email.ToLower() == email);

            if (emailExists)
            {
                return BadRequest("Student email already exists.");
            }

            var selectedClass = await _context.Classes
                .FirstOrDefaultAsync(c =>
                    c.ClassName == dto.ClassName);

            if (selectedClass == null)
            {
                return BadRequest(
                    "Selected class does not exist in database.");
            }

            var nextId = (await _context.Students
                .MaxAsync(s => (int?)s.StudentId) ?? 0) + 1;

            var student = new Student
            {
                StudentId = nextId,
                Name = dto.Name.Trim(),
                Email = email,
                Age = dto.Age,
                Gender = dto.Gender.Trim(),
                Phone = dto.Phone.Trim(),
                CollegeName = dto.CollegeName,
                RollNo = dto.RollNo,
                ClassNo = dto.ClassNo,
                ClassId = selectedClass.ClassId
            };

            _context.Students.Add(student);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Student successfully added!",
                studentId = student.StudentId
            });
        }

        // PUT: api/Students/5/assign-class
        // Existing student ko class assign karna
        [HttpPut("{studentId:int}/assign-class")]
        public async Task<IActionResult> AssignClass(
            int studentId,
            [FromBody] AssignClassRequest dto)
        {
            if (dto == null || dto.ClassId <= 0)
            {
                return BadRequest("Please select a valid class.");
            }

            // Student database mein find karna
            var student = await _context.Students
                .FirstOrDefaultAsync(s => s.StudentId == studentId);

            if (student == null)
            {
                return NotFound("Student not found.");
            }

            // Selected class database mein find karna
            var selectedClass = await _context.Classes
                .FirstOrDefaultAsync(c => c.ClassId == dto.ClassId);

            if (selectedClass == null)
            {
                return NotFound("Selected class not found.");
            }

            // Student ki ClassID update karna
            student.ClassId = selectedClass.ClassId;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Class successfully assigned!",
                studentId = student.StudentId,
                classId = selectedClass.ClassId,
                className = selectedClass.ClassName
            });
        }
    }

    // New student ke liye request model
    public class AddStudentRequest
    {
        public string Name { get; set; } = "";
        public string Email { get; set; } = "";
        public int? Age { get; set; }
        public string? Gender { get; set; }
        public string? Phone { get; set; }
        public string? CollegeName { get; set; }
        public int? RollNo { get; set; }
        public int? ClassNo { get; set; }
        public string ClassName { get; set; } = "";
    }

    // Class assignment ke liye request model
    public class AssignClassRequest
    {
        public int ClassId { get; set; }
    }
}
