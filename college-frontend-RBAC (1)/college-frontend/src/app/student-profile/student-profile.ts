
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auth, AppUser } from '../auth/auth';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-profile.html',
  styleUrl: './student-profile.css',
})
export class StudentProfile {

  student: Omit<AppUser, 'password'> | null = null;

  editMode = false;
  editName = '';
  editAge: number | null = null;

  constructor(private auth: Auth) {
    this.loadProfile();
  }

  loadProfile(): void {
    this.student = this.auth.getCurrentUser();

    if (this.student) {
      this.editName = this.student.name;
      this.editAge = this.student.age ?? null;
    }
  }

  enableEdit(): void {
    if (!this.student) return;

    this.editName = this.student.name;
    this.editAge = this.student.age ?? null;
    this.editMode = true;
  }

  cancelEdit(): void {
    this.editMode = false;
    this.loadProfile();
  }

  saveProfile(): void {

    if (
      !this.editName.trim() ||
      this.editAge === null ||
      !Number.isInteger(this.editAge) ||
      this.editAge < 1 ||
      this.editAge > 100
    ) {
      alert('Please enter a valid name and age.');
      return;
    }

    const updated = this.auth.updateStudentProfile({
      name: this.editName,
      age: this.editAge
    });

    if (updated) {
      this.loadProfile();
      this.editMode = false;
      alert('Profile updated successfully!');
    } else {
      alert('Unable to update profile.');
    }
  }
}
