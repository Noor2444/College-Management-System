using System;
using System.Collections.Generic;

namespace CollegeManagementAPI.ExistingModels;

public partial class Student
{
    public int StudentId { get; set; }

    public string? Name { get; set; }

    public int? Age { get; set; }

    public string? Gender { get; set; }

    public string? Phone { get; set; }

    public int? DepartmentId { get; set; }

    public int? UserId { get; set; }

    public string? Email { get; set; }

    public string? CollegeName { get; set; }

    public int? RollNo { get; set; }

    public int? ClassNo { get; set; }

    public int? ClassId { get; set; }

    public virtual Class? Class { get; set; }

    public virtual Department? Department { get; set; }

    public virtual ICollection<Enrollment> Enrollments { get; set; } = new List<Enrollment>();

    public virtual ICollection<StudentAttendance> StudentAttendances { get; set; } = new List<StudentAttendance>();

    public virtual ICollection<StudentResult> StudentResults { get; set; } = new List<StudentResult>();

    public virtual User? User { get; set; }
}
