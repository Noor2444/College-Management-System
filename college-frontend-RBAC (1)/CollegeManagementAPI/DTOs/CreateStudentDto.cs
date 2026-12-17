namespace CollegeManagementAPI.DTOs
{
    public class CreateStudentDto
    {
        public string? Name { get; set; }
        public int? Age { get; set; }
        public string? Gender { get; set; }
        public string? Phone { get; set; }
        public string? Email { get; set; }
        public string? CollegeName { get; set; }
        public int? RollNo { get; set; }
        public int? ClassNo { get; set; }

        // Angular se selected class ka naam receive hoga
        public string? ClassName { get; set; }
    }
}