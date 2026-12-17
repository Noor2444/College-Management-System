
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {

  teachers: any[] = [];

  addTeacher(teacher: any) {
    this.teachers.push(teacher);
  }

  getTeachers() {
    return this.teachers;
  }
}
