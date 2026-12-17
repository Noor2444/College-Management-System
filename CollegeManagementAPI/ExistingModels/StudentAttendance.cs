using System;
using System.Collections.Generic;

namespace CollegeManagementAPI.ExistingModels;

public partial class StudentAttendance
{
    public int AttendanceId { get; set; }

    public int StudentId { get; set; }

    public DateOnly AttendanceDate { get; set; }

    public string Status { get; set; } = null!;

    public string? Remarks { get; set; }

    public virtual Student Student { get; set; } = null!;
}
