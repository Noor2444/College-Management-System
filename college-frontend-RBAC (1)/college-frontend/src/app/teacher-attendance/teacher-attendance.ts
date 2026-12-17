
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Auth } from '../auth/auth';
import { ClassService, ClassItem } from '../class';
import {
  AttendanceService,
  AttendanceRecord,
  AttendanceStatus
} from '../attendance';

interface StudentRow {
  name: string;
  email: string;
  rollNo?: number;
  status: AttendanceStatus | null;
}

@Component({
  selector: 'app-teacher-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './teacher-attendance.html',
  styleUrl: './teacher-attendance.css'
})
export class TeacherAttendance implements OnInit {

  classes: ClassItem[] = [];
  students: StudentRow[] = [];

  selectedClassName = '';
  selectedDate = this.getTodayDate();

  teacherName = '';

  constructor(
    private auth: Auth,
    private classService: ClassService,
    private attendanceService: AttendanceService
  ) {}

  ngOnInit(): void {

    const currentUser = this.auth.getCurrentUser();

    if (!currentUser || currentUser.role !== 'teacher') {
      return;
    }

    this.teacherName = currentUser.name;

    // Load only classes created by this teacher
    this.classService.classes$.subscribe(allClasses => {

      this.classes = allClasses.filter(
        item => item.teacherName === this.teacherName
      );

      if (
        this.selectedClassName &&
        !this.classes.some(c => c.className === this.selectedClassName)
      ) {
        this.selectedClassName = '';
        this.students = [];
      }

    });
  }

  getTodayDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  loadStudents(): void {

    if (!this.selectedClassName) {
      this.students = [];
      return;
    }

    // Get students assigned to the selected class
    const allStudents = this.auth.getAllUsers().filter(
      user =>
        user.role === 'student' &&
        user.className === this.selectedClassName
    );

    // Load previously saved attendance for this class and date
    const savedAttendance = this.attendanceService.getAttendance();

    this.students = allStudents.map(student => {

      const existingRecord = savedAttendance.find(
        record =>
          record.studentEmail.toLowerCase() === student.email.toLowerCase() &&
          record.className === this.selectedClassName &&
          record.date === this.selectedDate
      );

      return {
        name: student.name,
        email: student.email,
        rollNo: student.rollNo,
        status: existingRecord ? existingRecord.status : null
      };
    });
  }

  onDateChange(): void {
    this.loadStudents();
  }

  saveAttendance(): void {

    if (!this.selectedClassName) {
      alert('Please select a class.');
      return;
    }

    if (this.students.length === 0) {
      alert('No students are assigned to this class.');
      return;
    }

    const incomplete = this.students.some(
      student => student.status === null
    );

    if (incomplete) {
      alert('Please mark attendance for every student.');
      return;
    }

    this.students.forEach(student => {

      const record: AttendanceRecord = {
        studentEmail: student.email,
        studentName: student.name,
        className: this.selectedClassName,
        date: this.selectedDate,
        status: student.status as AttendanceStatus,
        teacherName: this.teacherName
      };

      this.attendanceService.saveAttendance(record);
    });

    alert('Attendance saved successfully!');
  }

  get presentCount(): number {
    return this.students.filter(
      student => student.status === 'Present'
    ).length;
  }

  get absentCount(): number {
    return this.students.filter(
      student => student.status === 'Absent'
    ).length;
  }
}
