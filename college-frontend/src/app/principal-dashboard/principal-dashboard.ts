
import {
  Component,
  OnInit,
  DestroyRef,
  inject
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { Auth } from '../auth/auth';
import { ClassService, ClassItem } from '../class';

@Component({
  selector: 'app-principal-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './principal-dashboard.html',
  styleUrl: './principal-dashboard.css'
})
export class PrincipalDashboard implements OnInit {

  totalTeachers = 0;
  totalStudents = 0;
  totalClasses = 0;

  private destroyRef = inject(DestroyRef);

  constructor(
    private auth: Auth,
    private classService: ClassService
  ) {}

  ngOnInit(): void {

    // Update teacher and student counts
    this.auth.users$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(users => {
        this.totalTeachers = users.filter(
          user => user.role === 'teacher'
        ).length;

        this.totalStudents = users.filter(
          user => user.role === 'student'
        ).length;
      });

    // Update class count automatically
    this.classService.classes$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(classes => {
        this.totalClasses = classes.length;
      });
  }
}
