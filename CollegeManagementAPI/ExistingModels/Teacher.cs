using System;
using System.Collections.Generic;

namespace CollegeManagementAPI.ExistingModels;

public partial class Teacher
{
    public int TeacherId { get; set; }

    public string Name { get; set; } = null!;

    public string? Gender { get; set; }

    public string? Phone { get; set; }

    public int? DepartmentId { get; set; }

    public int? UserId { get; set; }

    public string? Email { get; set; }

    public string? Work { get; set; }

    public virtual ICollection<Class> Classes { get; set; } = new List<Class>();

    public virtual Department? Department { get; set; }

    public virtual ICollection<TeacherAttendance> TeacherAttendances { get; set; } = new List<TeacherAttendance>();

    public virtual User? User { get; set; }
}
