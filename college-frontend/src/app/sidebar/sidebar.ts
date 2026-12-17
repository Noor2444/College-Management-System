
import { Component } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
  Router
} from '@angular/router';

import { Auth, UserRole } from '../auth/auth';

interface MenuItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  get userName(): string {
    return this.auth.getCurrentUser()?.name ?? 'User';
  }

  get userRole(): UserRole | null {
    return this.auth.getRole();
  }

  get roleLabel(): string {
    const role = this.userRole;

    return role
      ? role.charAt(0).toUpperCase() + role.slice(1)
      : '';
  }

  get menuItems(): MenuItem[] {

    const menus: Record<UserRole, MenuItem[]> = {

      admin: [
        { label: 'Dashboard', route: '/admin/dashboard', icon: '⌂' },
        { label: 'Students', route: '/students', icon: '♙' },
        { label: 'Add Student', route: '/add-student', icon: '＋' },
        { label: 'Teachers', route: '/teachers', icon: '♧' },
        { label: 'Add Teacher', route: '/add-teacher', icon: '＋' },
        { label: 'Create Class', route: '/create-class', icon: '▤' },
        { label: 'View Classes', route: '/view-classes', icon: '▣' }
      ],

      teacher: [
        { label: 'Dashboard', route: '/teacher/dashboard', icon: '⌂' },
        { label: 'Students', route: '/students', icon: '♙' },
        { label: 'Create Class', route: '/create-class', icon: '▤' },
        { label: 'View Classes', route: '/view-classes', icon: '▣' },
        { label: 'Mark Attendance', route: '/teacher/attendance', icon: '◷' }
      ],

      student: [
        { label: 'Dashboard', route: '/student/dashboard', icon: '⌂' },
        { label: 'My Profile', route: '/student/profile', icon: '♙' },
        { label: 'My Classes', route: '/student/classes', icon: '▤' },
        { label: 'Attendance', route: '/student/attendance', icon: '◷' },
        { label: 'Results', route: '/student/results', icon: '▧' }
      ]
    };

    const role = this.userRole;

    return role ? menus[role] : [];
  }

  logout(): void {

    const confirmLogout = confirm(
      'Are you sure you want to logout?'
    );

    if (confirmLogout) {
      this.auth.logout();
      this.router.navigate(['/login']);
    }
  }
}
