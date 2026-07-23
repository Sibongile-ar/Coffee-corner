import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  fullName = '';
  email = '';
  password = '';
  confirmPassword = '';

  message = '';
  success = '';
  showPassword = false;
showConfirmPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register() {

    this.message = '';
    this.success = '';

 if (
  !this.fullName ||
  !this.email ||
  !this.password ||
  !this.confirmPassword
) {

  this.message = 'Please fill in all fields.';
  return;

}

// Full name validation
const fullNamePattern = /^[A-Za-z ]+$/;

if (!fullNamePattern.test(this.fullName.trim())) {

  this.message = 'Full name must contain letters only.';
  return;

}

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.email)) {

      this.message = 'Enter a valid email address.';
      return;

    }

    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!passwordPattern.test(this.password)) {

      this.message =
        'Password must be at least 8 characters and contain an uppercase letter, lowercase letter and a number.';

      return;

    }

    if (this.password !== this.confirmPassword) {

      this.message = 'Passwords do not match.';
      return;

    }

    const user: User = {

      id: Date.now(),

      fullName: this.fullName,

      email: this.email,

      password: this.password

    };

    const registered = this.authService.register(user);

    if (!registered) {

      this.message = 'Email already exists.';
      return;

    }

    this.success = 'Registration successful! Redirecting...';

    setTimeout(() => {

      this.router.navigate(['/login']);

    }, 1500);

  }

}