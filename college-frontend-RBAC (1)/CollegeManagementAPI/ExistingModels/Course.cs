using System;
using System.Collections.Generic;

namespace CollegeManagementAPI.ExistingModels;

public partial class Course
{
    public int CourseId { get; set; }

    public string CourseName { get; set; } = null!;

    public string? CourseCode { get; set; }

    public int? CreditHours { get; set; }

    public int? DepartmentId { get; set; }

    public virtual Department? Department { get; set; }

    public virtual ICollection<Enrollment> Enrollments { get; set; } = new List<Enrollment>();

    public virtual ICollection<StudentResult> StudentResults { get; set; } = new List<StudentResult>();
}
