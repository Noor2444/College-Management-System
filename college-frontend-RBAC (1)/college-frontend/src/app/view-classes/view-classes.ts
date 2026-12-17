
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

import { ClassService, ClassItem } from '../class';
import { Auth } from '../auth/auth';

@Component({
  selector: 'app-view-classes',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule
  ],
  templateUrl: './view-classes.html',
  styleUrl: './view-classes.css'
})
export class ViewClasses implements OnInit, OnDestroy {

  classes: ClassItem[] = [];

  isAdmin = false;

  editingClass: ClassItem | null = null;

  editingIndex: number = -1;

  private subscription?: Subscription;

  constructor(
    private classService: ClassService,
    private auth: Auth
  ) {}

  ngOnInit(): void {

    // Check logged-in user's role
    this.isAdmin = this.auth.getRole() === 'admin';

    // Listen for class changes
    this.subscription = this.classService.classes$.subscribe(
      classes => {
        this.classes = classes;
      }
    );
  }

  // Open edit popup
  startEdit(item: ClassItem, index: number): void {

    if (!this.isAdmin) {
      return;
    }

    this.editingClass = { ...item };
    this.editingIndex = index;
  }

  // Save edited class
  saveEdit(): void {

    if (!this.isAdmin || !this.editingClass) {
      return;
    }

    const className = this.editingClass.className.trim();
    const subject = this.editingClass.subject.trim();

    if (!className || !subject) {
      alert('Please enter both class name and subject.');
      return;
    }

    const updatedClass: ClassItem = {
      className,
      subject,
      teacherName: this.editingClass.teacherName.trim() || 'Not assigned'
    };

    const success = this.classService.updateClass(
      this.editingIndex,
      updatedClass
    );

    if (success) {
      alert('Class updated successfully!');
      this.cancelEdit();
    } else {
      alert('Unable to update class.');
    }
  }

  // Close popup
  cancelEdit(): void {
    this.editingClass = null;
    this.editingIndex = -1;
  }

  // Delete class
  deleteClass(index: number): void {

    if (!this.isAdmin) {
      return;
    }

    const selectedClass = this.classes[index];

    if (!selectedClass) {
      return;
    }

    const confirmed = confirm(
      `Are you sure you want to delete "${selectedClass.className}"?`
    );

    if (!confirmed) {
      return;
    }

    const success = this.classService.deleteClass(index);

    if (success) {
      alert('Class deleted successfully!');
    } else {
      alert('Unable to delete class.');
    }
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
