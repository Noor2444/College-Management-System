
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../auth/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  email = '';
  password = '';
  confirmPassword = '';
  submitted = false;

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  onRegister(): void {

    this.submitted = true;

    if (
      !this.email.trim() ||
      !this.password ||
      !this.confirmPassword ||
      this.password.length < 8 ||
      this.password !== this.confirmPassword
    ) {
      return;
    }

    const registered = this.auth.registerUser(
      this.email,
      this.password
    );

    if (!registered) {
      alert(
        'Email not found or registration has already been completed. Please contact your Principal.'
      );
      return;
    }

    alert('Registration successful! You can now login.');

    this.router.navigate(['/login']);
  }
}
