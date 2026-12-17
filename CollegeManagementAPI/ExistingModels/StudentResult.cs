using System;
using System.Collections.Generic;

namespace CollegeManagementAPI.ExistingModels;

public partial class StudentResult
{
    public int ResultId { get; set; }

    public int StudentId { get; set; }

    public int CourseId { get; set; }

    public string ExamName { get; set; } = null!;

    public decimal Marks { get; set; }

    public decimal TotalMarks { get; set; }

    public string? Grade { get; set; }

    public DateOnly ExamDate { get; set; }

    public virtual Course Course { get; set; } = null!;

    public virtual Student Student { get; set; } = null!;
}
