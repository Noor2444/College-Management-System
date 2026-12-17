using System;
using System.Collections.Generic;

namespace CollegeManagementAPI.ExistingModels;

public partial class TeacherAttendance
{
    public int AttendanceId { get; set; }

    public int TeacherId { get; set; }

    public DateOnly AttendanceDate { get; set; }

    public string Status { get; set; } = null!;

    public string? Remarks { get; set; }

    public virtual Teacher Teacher { get; set; } = null!;
}
