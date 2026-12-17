
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { ClassService, ClassItem } from '../class';
import { Sidebar } from '../sidebar/sidebar';
import { Auth } from '../auth/auth';

@Component({
  selector: 'app-create-class',
  standalone: true,
  imports: [FormsModule, CommonModule, Sidebar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class CreateClass {

  classData = {
    className: '',
    subject: ''
  };

  classes: ClassItem[] = [];

  constructor(
    private classService: ClassService,
    private auth: Auth
  ) {
    this.classes = this.classService.getClasses();

    this.classService.classes$.subscribe(classes => {
      this.classes = classes;
    });
  }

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

    this.classService.addClass({
      className: this.classData.className.trim(),
      subject: this.classData.subject.trim(),
      teacherName: teacherName
    });

    alert('Class created successfully!');

    this.classData = {
      className: '',
      subject: ''
    };
  }
}
