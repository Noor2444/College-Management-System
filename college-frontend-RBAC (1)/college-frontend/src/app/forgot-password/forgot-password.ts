
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../auth/auth';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPassword {

  email = '';
  newPassword = '';
  confirmPassword = '';

  message = '';
  errorMessage = '';
  success = false;

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  resetPassword(): void {

    this.message = '';
    this.errorMessage = '';
    this.success = false;

    // Check empty fields
    if (
      !this.email.trim() ||
      !this.newPassword ||
      !this.confirmPassword
    ) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }

    // Check password length
    if (this.newPassword.length < 6) {
      this.errorMessage = 'Password must contain at least 6 characters.';
      return;
    }

    // Check password confirmation
    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    // Update password
    const result = this.auth.resetPassword(
      this.email.trim(),
      this.newPassword
    );

    if (!result) {
      this.errorMessage =
        'No registered student or teacher account found with this email.';
      return;
    }

    // Show success message
    this.success = true;
    this.message = 'Password reset successfully! Redirecting to Login...';

    // Clear fields
    this.email = '';
    this.newPassword = '';
    this.confirmPassword = '';

    // Automatically navigate to Login after 2 seconds
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 2000);
  }
}
