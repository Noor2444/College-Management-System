
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ClassService, ClassItem } from '../class';
import { Auth } from '../auth/auth';

@Component({
  selector: 'app-create-class',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-class.html',
  styleUrl: './create-class.css'
})
export class CreateClass {

  classData = {
    className: '',
    subject: ''
  };

  constructor(
    private classService: ClassService,
    private auth: Auth
  ) {}

  createClass(): void {

    if (
      !this.classData.className.trim() ||
      !this.classData.subject.trim()
    ) {
      alert('Please enter class name and subject.');
      return;
    }

    const currentUser = this.auth.getCurrentUser();

    const teacherName =
      currentUser?.role === 'teacher'
        ? currentUser.name
        : 'Not assigned';

    const newClass: ClassItem = {
      className: this.classData.className.trim(),
      subject: this.classData.subject.trim(),
      teacherName: teacherName
    };

    this.classService.addClass(newClass);

    alert('Class created successfully!');

    this.classData = {
      className: '',
      subject: ''
    };
  }
}
