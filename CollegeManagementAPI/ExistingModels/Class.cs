using System;
using System.Collections.Generic;

namespace CollegeManagementAPI.ExistingModels;

public partial class Class
{
    public int ClassId { get; set; }

    public string ClassName { get; set; } = null!;

    public int? Semester { get; set; }

    public int? DepartmentId { get; set; }

    public string? Subject { get; set; }

    public int? TeacherId { get; set; }

    public virtual Department? Department { get; set; }

    public virtual ICollection<Student> Students { get; set; } = new List<Student>();

    public virtual Teacher? Teacher { get; set; }
}
