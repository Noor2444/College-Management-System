
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ClassItem {
  className: string;
  subject: string;
  teacherName: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClassService {

  private storageKey = 'collegeClasses';

  private loadClasses(): ClassItem[] {
    try {
      const saved = JSON.parse(
        localStorage.getItem(this.storageKey) || '[]'
      );

      return saved.map((item: Partial<ClassItem>) => ({
        className: item.className || '',
        subject: item.subject || '',
        teacherName: item.teacherName || 'Not assigned'
      }));

    } catch {
      return [];
    }
  }

  private classesSubject = new BehaviorSubject<ClassItem[]>(
    this.loadClasses()
  );

  classes$ = this.classesSubject.asObservable();

  // Save classes to localStorage
  private saveClasses(classes: ClassItem[]): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(classes)
    );

    this.classesSubject.next([...classes]);
  }

  // Add new class
  addClass(newClass: ClassItem): void {
    const classes = this.classesSubject.value;

    this.saveClasses([...classes, newClass]);
  }

  // Get all classes
  getClasses(): ClassItem[] {
    return this.classesSubject.value;
  }

  // Update existing class
  updateClass(index: number, updatedClass: ClassItem): boolean {

    const classes = [...this.classesSubject.value];

    if (index < 0 || index >= classes.length) {
      return false;
    }

    classes[index] = {
      ...updatedClass,
      className: updatedClass.className.trim(),
      subject: updatedClass.subject.trim(),
      teacherName: updatedClass.teacherName.trim() || 'Not assigned'
    };

    this.saveClasses(classes);

    return true;
  }

  // Delete class
  deleteClass(index: number): boolean {

    const classes = [...this.classesSubject.value];

    if (index < 0 || index >= classes.length) {
      return false;
    }

    classes.splice(index, 1);

    this.saveClasses(classes);

    return true;
  }
}
