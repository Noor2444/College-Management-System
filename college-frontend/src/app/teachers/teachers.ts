
import {
  Component,
  OnInit,
  DestroyRef,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { Auth } from '../auth/auth';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './teachers.html',
  styleUrl: './teachers.css'
})
export class Teachers implements OnInit {

  teachers: any[] = [];

  private destroyRef = inject(DestroyRef);

  constructor(private auth: Auth) {}

  ngOnInit(): void {
    this.auth.users$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(users => {
        this.teachers = users.filter(
          user => user.role === 'teacher'
        );
      });
  }
}
