
import {
  Component,
  OnInit,
  DestroyRef,
  ChangeDetectorRef,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { ClassApi, DatabaseClass } from '../services/class-api';
import { Student as StudentApi } from '../services/student';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students implements OnInit {

  students: any[] = [];
  classes: DatabaseClass[] = [];

  classAssignments: { [key: number]: number | null } = {};

  isLoading = false;
  isLoadingClasses = false;

  errorMessage = '';
  classErrorMessage = '';

  private destroyRef = inject(DestroyRef);

  constructor(
    private classApi: ClassApi,
    private studentApi: StudentApi,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadStudents();
    this.loadClasses();
  }

  // Students database se load karna
  loadStudents(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.studentApi.getStudents()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({

        next: (data) => {

          this.students = Array.isArray(data) ? data : [];

          // Database se existing assigned class load karna
          this.students.forEach(student => {

            this.classAssignments[student.studentId] =
              student.classId ?? null;

          });

          this.isLoading = false;
          this.cdr.detectChanges();

        },

        error: (error) => {

          console.error('Students API Error:', error);

          this.students = [];
          this.isLoading = false;

          this.errorMessage =
            'Unable to load students from database.';

          this.cdr.detectChanges();

        }
      });
  }

  // Classes database se load karna
  loadClasses(): void {

    this.isLoadingClasses = true;
    this.classErrorMessage = '';

    this.classApi.getClasses()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({

        next: (data) => {

          console.log('CLASSES API DATA:', data);

          this.classes = Array.isArray(data) ? data : [];

          this.isLoadingClasses = false;
          this.cdr.detectChanges();

        },

        error: (error) => {

          console.error('Classes API Error:', error);

          this.classes = [];
          this.isLoadingClasses = false;

          this.classErrorMessage =
            'Unable to load classes from database.';

          this.cdr.detectChanges();

        }
      });
  }

  // Student ko selected class assign karna
  assignClass(studentId: number): void {

    const selectedClassId = this.classAssignments[studentId];

    if (
      selectedClassId === null ||
      selectedClassId === undefined
    ) {

      alert('Please select a class.');
      return;

    }

    this.studentApi.assignClass(studentId, selectedClassId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({

        next: (response) => {

          alert(
            response.message ||
            'Class successfully assigned!'
          );

          console.log(
            'Class Assignment Response:',
            response
          );

          // Database se updated students dobara load karna
          this.loadStudents();

        },

        error: (error) => {

          console.error('Assign Class API Error:', error);

          alert(
            error.error?.message ||
            error.error ||
            'Unable to assign class. Please try again.'
          );

        }

      });
  }
}
