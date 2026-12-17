
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import {
  AttendanceService,
  AttendanceRecord
} from '../attendance';

import { Auth } from '../auth/auth';

@Component({
  selector: 'app-student-attendance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-attendance.html',
  styleUrl: './student-attendance.css'
})
export class StudentAttendance implements OnInit, OnDestroy {

  attendanceRecords: AttendanceRecord[] = [];

  private attendanceSubscription?: Subscription;

  constructor(
    private attendanceService: AttendanceService,
    private auth: Auth
  ) {}

  ngOnInit(): void {
    this.attendanceSubscription =
      this.attendanceService.attendance$.subscribe(() => {
        this.loadAttendance();
      });

    this.loadAttendance();
  }

  loadAttendance(): void {
    const currentUser = this.auth.getCurrentUser();

    if (!currentUser) {
      this.attendanceRecords = [];
      return;
    }

    this.attendanceRecords =
      this.attendanceService
        .getStudentAttendance(currentUser.email)
        .sort((a, b) => b.date.localeCompare(a.date));
  }

  get totalClasses(): number {
    return this.attendanceRecords.length;
  }

  get presentCount(): number {
    return this.attendanceRecords.filter(
      record => record.status === 'Present'
    ).length;
  }

  get absentCount(): number {
    return this.attendanceRecords.filter(
      record => record.status === 'Absent'
    ).length;
  }

  get attendancePercentage(): number {
    if (this.totalClasses === 0) {
      return 0;
    }

    return Math.round((this.presentCount / this.totalClasses) * 100);
  }

  ngOnDestroy(): void {
    this.attendanceSubscription?.unsubscribe();
  }
}
