
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { Auth } from '../auth/auth';
import { ClassApi, DatabaseClass } from '../services/class-api';
import { Student as StudentApi } from '../services/student';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css'
})
export class AddStudent {

  student = {
    name: '',
    email: '',
    age: null as number | null,
    gender: '',
    phone: '',
    collegeName: '',
    rollNo: null as number | null,
    classNo: null as number | null,
    className: ''
  };

  classes: DatabaseClass[] = [];

  isSaving = false;
  isLoadingClasses = true;

  constructor(
    private auth: Auth,
    private classApi: ClassApi,
    private studentApi: StudentApi
  ) {
    // Load classes from SQL Server database
    this.classApi.getClasses().subscribe({
      next: (classes) => {
        this.classes = classes;
        this.isLoadingClasses = false;

        console.log('Database Classes:', classes);
      },

      error: (error) => {
        this.isLoadingClasses = false;

        console.error('Classes API Error:', error);

        alert('Unable to load classes from database.');
      }
    });
  }

  addStudent(form: NgForm): void {

    if (
      form.invalid ||
      this.student.age === null ||
      this.student.rollNo === null ||
      this.student.classNo === null ||
      !this.student.className ||
      !this.student.gender ||
      !this.student.phone.trim()
    ) {
      form.control.markAllAsTouched();
      return;
    }

    const email = this.student.email.trim().toLowerCase();

    // Check duplicate email
    const emailExists =
      email === 'admin@college.com' ||
      this.auth.getAllUsers().some(
        user => user.email.trim().toLowerCase() === email
      );

    if (emailExists) {
      alert('This email is already registered!');
      return;
    }

    // Student data sent to backend
    const studentData = {
      name: this.student.name.trim(),
      email: email,
      age: this.student.age,
      gender: this.student.gender,
      phone: this.student.phone.trim(),
      collegeName: this.student.collegeName.trim(),
      rollNo: this.student.rollNo,
      classNo: this.student.classNo,
      className: this.student.className
    };

    console.log('Add Student function called');
    console.log('Data being sent to backend:', studentData);

    this.isSaving = true;

    // Save student in SQL Server
    this.studentApi.addStudent(studentData).subscribe({

      next: (response) => {

        // Create local student account
        const added = this.auth.addUserByPrincipal({
          name: this.student.name.trim(),
          email: email,
          age: this.student.age!,
          collegeName: this.student.collegeName.trim(),
          rollNo: this.student.rollNo!,
          classNo: this.student.classNo!,
          className: this.student.className,
          role: 'student'
        });

        this.isSaving = false;

        if (!added) {
          alert(
            'Student saved in database, but local account could not be created. Please check the email.'
          );
          return;
        }

        alert(
          'Student successfully saved! Student ID: ' +
          response.studentId
        );

        // Reset form
        form.resetForm();

        this.student = {
          name: '',
          email: '',
          age: null,
          gender: '',
          phone: '',
          collegeName: '',
          rollNo: null,
          classNo: null,
          className: ''
        };
      },

      error: (error) => {

        this.isSaving = false;

        console.error('Add Student API Error:', error);

        const message =
          error.error?.message ||
          error.error ||
          'Unable to save student. Please try again.';

        alert(message);
      }
    });
  }
}
