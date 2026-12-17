import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AttendanceStatus = 'Present' | 'Absent';

export interface AttendanceRecord {
  studentEmail: string;
  studentName: string;
  className: string;
  date: string;
  status: AttendanceStatus;
  teacherName: string;
}

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {

  private readonly storageKey = 'collegeAttendance';

  private attendanceSubject = new BehaviorSubject<AttendanceRecord[]>(
    this.loadAttendance()
  );

  attendance$ = this.attendanceSubject.asObservable();

  private loadAttendance(): AttendanceRecord[] {
    try {
      return JSON.parse(
        localStorage.getItem(this.storageKey) || '[]'
      ) as AttendanceRecord[];
    } catch {
      return [];
    }
  }

  getAttendance(): AttendanceRecord[] {
    return this.attendanceSubject.value;
  }

  getStudentAttendance(email: string): AttendanceRecord[] {
    return this.attendanceSubject.value.filter(
      record => record.studentEmail.toLowerCase() === email.toLowerCase()
    );
  }

  saveAttendance(record: AttendanceRecord): void {
    const records = [...this.attendanceSubject.value];

    const existingIndex = records.findIndex(item =>
      item.studentEmail.toLowerCase() === record.studentEmail.toLowerCase() &&
      item.className === record.className &&
      item.date === record.date
    );

    if (existingIndex >= 0) {
      records[existingIndex] = record;
    } else {
      records.push(record);
    }

    localStorage.setItem(this.storageKey, JSON.stringify(records));
    this.attendanceSubject.next(records);
  }
}
