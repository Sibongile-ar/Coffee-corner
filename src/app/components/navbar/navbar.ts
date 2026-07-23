import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {

  cartCount = 0;

  loggedIn = false;
  userName = '';

  // Mobile menu
  menuOpen = false;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.cartService.cartCount$.subscribe(count => {
      this.cartCount = count;
    });

    this.loadUser();

  }

 loadUser() {

  this.loggedIn = this.authService.isLoggedIn();

  const user = this.authService.getLoggedInUser();

  this.userName = user?.fullName || '';

}

  logout() {

    this.authService.logout();

    this.loggedIn = false;
    this.userName = '';

    this.menuOpen = false;

    this.router.navigate(['/login']);

  }

}