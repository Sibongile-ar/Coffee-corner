import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';

  message = '';

  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {

    this.message = '';

    if (!this.email || !this.password) {

      this.message = 'Please fill in all fields.';
      return;

    }

    const success = this.authService.login(
      this.email,
      this.password
    );

    if (success) {

      this.router.navigate(['/']).then(() => {
        window.location.reload();
      });

    } else {

      this.message = 'Invalid email or password.';

    }

  }

} // <-- This closes the Login class