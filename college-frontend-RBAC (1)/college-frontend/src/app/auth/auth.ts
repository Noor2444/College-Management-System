
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type UserRole = 'admin' | 'teacher' | 'student';

export interface AppUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  age?: number;
  collegeName?: string;
  work?: string;
  rollNo?: number;
  classNo?: number;
  className?: string;
  registered: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private readonly currentUserKey = 'currentUser';
  private readonly registeredUsersKey = 'registeredUsers';

  private usersSubject = new BehaviorSubject<AppUser[]>([]);
  users$ = this.usersSubject.asObservable();

  private readonly adminUser: AppUser = {
    name: 'College Admin',
    email: 'admin@college.com',
    password: 'admin123',
    role: 'admin',
    registered: true
  };

  constructor() {
    this.usersSubject.next(this.getUsers());
  }

  // Get users from localStorage
  private getUsers(): AppUser[] {
    try {
      return JSON.parse(
        localStorage.getItem(this.registeredUsersKey) || '[]'
      ) as AppUser[];
    } catch {
      return [];
    }
  }

  // Save users
  private saveUsers(users: AppUser[]): void {
    localStorage.setItem(
      this.registeredUsersKey,
      JSON.stringify(users)
    );

    this.usersSubject.next([...users]);
  }

  // Admin adds teacher or student
  addUserByPrincipal(
    user: Omit<AppUser, 'password' | 'registered'>
  ): boolean {

    const email = user.email.trim().toLowerCase();

    if (
      email === this.adminUser.email ||
      this.getUsers().some(
        item => item.email.toLowerCase() === email
      )
    ) {
      return false;
    }

    const newUser: AppUser = {
      ...user,
      email,
      password: '',
      registered: false
    };

    const users = this.getUsers();
    users.push(newUser);

    this.saveUsers(users);

    return true;
  }

  // User registration
  registerUser(email: string, password: string): boolean {

    const normalizedEmail = email.trim().toLowerCase();
    const users = this.getUsers();

    const user = users.find(
      item =>
        item.email.toLowerCase() === normalizedEmail &&
        !item.registered
    );

    if (!user) {
      return false;
    }

    user.password = password;
    user.registered = true;

    this.saveUsers(users);

    return true;
  }

  // Login
  loginUser(email: string, password: string): boolean {

    const normalizedEmail = email.trim().toLowerCase();

    // Admin login
    if (
      normalizedEmail === this.adminUser.email &&
      password === this.adminUser.password
    ) {
      this.setCurrentUser(this.adminUser);
      return true;
    }

    // Teacher and student login
    const user = this.getUsers().find(
      item =>
        item.email.toLowerCase() === normalizedEmail &&
        item.password === password &&
        item.registered === true
    );

    if (!user) {
      return false;
    }

    this.setCurrentUser(user);

    return true;
  }

  // Get all users
  getAllUsers(): AppUser[] {
    return this.getUsers();
  }

  // Get current user
  getCurrentUser(): Omit<AppUser, 'password'> | null {

    try {
      const value = localStorage.getItem(this.currentUserKey);

      if (!value) {
        return null;
      }

      const user = JSON.parse(value) as Partial<AppUser>;

      if (
        !user.name ||
        !user.email ||
        !['admin', 'teacher', 'student'].includes(user.role || '')
      ) {
        this.logout();
        return null;
      }

      return user as Omit<AppUser, 'password'>;

    } catch {
      this.logout();
      return null;
    }
  }

  // Save current user without password
  private setCurrentUser(user: AppUser): void {

    const { password, ...safeUser } = user;

    localStorage.setItem(
      this.currentUserKey,
      JSON.stringify(safeUser)
    );
  }

  // Get user role
  getRole(): UserRole | null {
    return this.getCurrentUser()?.role ?? null;
  }

  // Check login
  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  // Dashboard according to role
  getDashboardRoute(): string {
    switch (this.getRole()) {
      case 'admin':
        return '/admin/dashboard';

      case 'teacher':
        return '/teacher/dashboard';

      case 'student':
        return '/student/dashboard';

      default:
        return '/login';
    }
  }

  // Assign student to class
  assignStudentToClass(
    email: string,
    className: string
  ): boolean {

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedClass = className.trim();

    if (!normalizedEmail || !normalizedClass) {
      return false;
    }

    const users = this.getUsers();

    const student = users.find(
      user =>
        user.email.toLowerCase() === normalizedEmail &&
        user.role === 'student'
    );

    if (!student) {
      return false;
    }

    student.className = normalizedClass;

    this.saveUsers(users);

    return true;
  }

  // Update student profile
  updateStudentProfile(
    updates: { name: string; age: number }
  ): boolean {

    const currentUser = this.getCurrentUser();

    if (
      !currentUser ||
      currentUser.role !== 'student' ||
      !updates.name.trim() ||
      !Number.isInteger(updates.age) ||
      updates.age < 1 ||
      updates.age > 100
    ) {
      return false;
    }

    const users = this.getUsers();

    const index = users.findIndex(
      user =>
        user.email.toLowerCase() ===
        currentUser.email.toLowerCase()
    );

    if (index === -1) {
      return false;
    }

    users[index] = {
      ...users[index],
      name: updates.name.trim(),
      age: updates.age
    };

    this.saveUsers(users);
    this.setCurrentUser(users[index]);

    return true;
  }

  // Forgot Password - Students and Teachers
  resetPassword(email: string, newPassword: string): boolean {

    const normalizedEmail = email.trim().toLowerCase();

    if (
      !normalizedEmail ||
      !newPassword ||
      newPassword.length < 6
    ) {
      return false;
    }

    const users = this.getUsers();

    const userIndex = users.findIndex(
      item =>
        item.email.trim().toLowerCase() === normalizedEmail &&
        item.registered === true &&
        (item.role === 'student' || item.role === 'teacher')
    );

    if (userIndex === -1) {
      return false;
    }

    users[userIndex] = {
      ...users[userIndex],
      password: newPassword
    };
    this.saveUsers(users);

    return true;
  }

  // Logout
  logout(): void {
    localStorage.removeItem(this.currentUserKey);
  }
}
