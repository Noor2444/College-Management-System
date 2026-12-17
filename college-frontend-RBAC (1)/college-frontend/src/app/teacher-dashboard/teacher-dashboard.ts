
import { Component, OnInit, DestroyRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { ClassService, ClassItem } from '../class';
import { Auth } from '../auth/auth';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './teacher-dashboard.html',
  styleUrl: './teacher-dashboard.css'
})
export class TeacherDashboard implements OnInit {

  classes: ClassItem[] = [];

  private destroyRef = inject(DestroyRef);

  constructor(
    private classService: ClassService,
    private auth: Auth
  ) {}

  ngOnInit(): void {

    this.classService.classes$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(allClasses => {

        const currentUser = this.auth.getCurrentUser();

        if (!currentUser || currentUser.role !== 'teacher') {
          this.classes = [];
          return;
        }

        // Show only classes created by the logged-in teacher
        this.classes = allClasses.filter(
          item => item.teacherName === currentUser.name
        );

      });

  }

  getSubjectCount(): number {

    const uniqueSubjects = new Set(
      this.classes.map(item => item.subject.trim().toLowerCase())
    );

    return uniqueSubjects.size;
  }

}
