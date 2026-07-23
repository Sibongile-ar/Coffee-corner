import { Component } from '@angular/core';
import { Coffee } from '../../models/coffee';
import { CoffeeService } from '../../services/coffeeservice';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {

  coffees: Coffee[] = [];

constructor(
  private coffeeService: CoffeeService,
  private cartService: CartService
) {
  this.coffees = this.coffeeService.getCoffees();
}

 addToCart(coffee: Coffee) {

  this.cartService.addToCart(coffee);

  alert(`${coffee.name} added to cart!`);

}

}