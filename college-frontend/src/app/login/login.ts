import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Auth } from '../auth/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  submitted = false;

  constructor(private auth: Auth, private router: Router) {
    if (this.auth.isLoggedIn()) this.router.navigateByUrl(this.auth.getDashboardRoute());
  }

  onLogin(): void {
    this.submitted = true;
    if (!this.email.trim() || !this.password.trim()) return;

    if (!this.auth.loginUser(this.email, this.password)) {
      alert('Invalid email or password. Please check the demo accounts below.');
      return;
    }

    this.router.navigateByUrl(this.auth.getDashboardRoute());
  }
}
