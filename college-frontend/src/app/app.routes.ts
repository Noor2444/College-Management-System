
import { Routes } from '@angular/router';
import { AppLayout } from './layout/app.layout';
import { Login } from './login/login';
import { Register } from './register/register';
import { ForgotPassword } from './forgot-password/forgot-password';
import { PrincipalDashboard } from './principal-dashboard/principal-dashboard';
import { TeacherDashboard } from './teacher-dashboard/teacher-dashboard';
import { StudentDashboard } from './student-dashboard/student-dashboard';
import { StudentClassDetails } from './student-class-details/student-class-details';
import { Students } from './students/students';
import { AddStudent } from './add-student/add-student';
import { Teachers } from './teachers/teachers';
import { AddTeacher } from './add-teacher/add-teacher';
import { CreateClass } from './create-class/create-class';
import { TeacherAttendance } from './teacher-attendance/teacher-attendance';
import { ViewClasses } from './view-classes/view-classes';
import { StudentProfile } from './student-profile/student-profile';
import { StudentClasses } from './student-classes/student-classes';
import { StudentAttendance } from './student-attendance/student-attendance';
import { StudentResults } from './student-results/student-results';

import {
  authGuard,
  roleGuard,
  dashboardRedirectGuard
} from './auth-guard/auth-guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'forgot-password', component: ForgotPassword },
  {
    path: '',
    component: AppLayout,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        canActivate: [dashboardRedirectGuard],
        component: Login
      },
      {
        path: 'dashboard',
        canActivate: [dashboardRedirectGuard],
        component: Login
      },
      {
        path: 'admin/dashboard',
        component: PrincipalDashboard,
        canActivate: [roleGuard],
        data: { roles: ['admin'] }
      },
      {
        path: 'principal-dashboard',
        redirectTo: 'admin/dashboard',
        pathMatch: 'full'
      },
      {
        path: 'students',
        component: Students,
        canActivate: [roleGuard],
        data: { roles: ['admin', 'teacher'] }
      },
      {
        path: 'add-student',
        component: AddStudent,
        canActivate: [roleGuard],
        data: { roles: ['admin'] }
      },
      {
        path: 'teachers',
        component: Teachers,
        canActivate: [roleGuard],
        data: { roles: ['admin'] }
      },
      {
        path: 'add-teacher',
        component: AddTeacher,
        canActivate: [roleGuard],
        data: { roles: ['admin'] }
      },
      {
        path: 'view-classes',
        component: ViewClasses,
        canActivate: [roleGuard],
        data: { roles: ['admin', 'teacher'] }
      },
      {
        path: 'create-class',
        component: CreateClass,
        canActivate: [roleGuard],
        data: { roles: ['admin', 'teacher'] }
      },
      {
        path: 'teacher/dashboard',
        component: TeacherDashboard,
        canActivate: [roleGuard],
        data: { roles: ['teacher'] }
      },
      {
        path: 'teacher-dashboard',
        redirectTo: 'teacher/dashboard',
        pathMatch: 'full'
      },
      {
        path: 'teacher/attendance',
        component: TeacherAttendance,
        canActivate: [roleGuard],
        data: { roles: ['teacher'] }
      },
      {
        path: 'student/dashboard',
        component: StudentDashboard,
        canActivate: [roleGuard],
        data: { roles: ['student'] }
      },
      {
        path: 'student-dashboard',
        redirectTo: 'student/dashboard',
        pathMatch: 'full'
      },
      {
        path: 'student/classes/:className',
        component: StudentClassDetails,
        canActivate: [roleGuard],
        data: { roles: ['student'] }
      },
      {
        path: 'student/profile',
        component: StudentProfile,
        canActivate: [roleGuard],
        data: { roles: ['student'] }
      },
      {
        path: 'student/classes',
        component: StudentClasses,
        canActivate: [roleGuard],
        data: { roles: ['student'] }
      },
      {
        path: 'view-classes',
        component: ViewClasses,
        canActivate: [roleGuard],
        data: { roles: ['admin', 'teacher'] }
      },
      {
        path: 'student/attendance',
        component: StudentAttendance,
        canActivate: [roleGuard],
        data: { roles: ['student'] }
      },
      {
        path: 'student/results',
        component: StudentResults,
        canActivate: [roleGuard],
        data: { roles: ['student'] }
      }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
