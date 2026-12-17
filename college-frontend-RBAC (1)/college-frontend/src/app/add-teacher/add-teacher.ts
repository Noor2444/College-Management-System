
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TeacherService } from '../teacher';
import { Auth } from '../auth/auth';

@Component({
  selector: 'app-add-teacher',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-teacher.html',
  styleUrl: './add-teacher.css'
})
export class AddTeacher {

  teacher = {
    name: '',
    email: '',
    age: null as number | null,
    collegeName: '',
    work: ''
  };

  teachers: any[] = [];

  constructor(
    private teacherService: TeacherService,
    private auth: Auth
  ) {
    this.teachers = this.teacherService.getTeachers();
  }

  addTeacher(form: NgForm): void {

    if (form.invalid || this.teacher.age === null) {
      form.control.markAllAsTouched();
      return;
    }

    const added = this.auth.addUserByPrincipal({
      name: this.teacher.name,
      email: this.teacher.email,
      age: this.teacher.age,
      collegeName: this.teacher.collegeName,
      work: this.teacher.work,
      role: 'teacher'
    });

    if (!added) {
      alert('This email is already registered in the system.');
      return;
    }

    this.teacherService.addTeacher({ ...this.teacher });

    this.teachers = this.teacherService.getTeachers();

    alert('Teacher added successfully! They can now register using this email.');

    form.resetForm();

    this.teacher = {
      name: '',
      email: '',
      age: null,
      collegeName: '',
      work: ''
    };
  }
}
