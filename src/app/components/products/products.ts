import { Component } from '@angular/core';
import { Coffee } from '../../models/coffee';
import { CoffeeService } from '../../services/coffeeservice';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  coffees: Coffee[] = [];

  constructor(
    private coffeeService: CoffeeService,
    private cartService: CartService
  ) {
    this.coffees = this.coffeeService.getProducts();
  }

  addToCart(coffee: Coffee) {
    this.cartService.addToCart(coffee);
    alert(`${coffee.name} added to cart!`);
  }

}
