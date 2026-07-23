import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Coffee } from '../../models/coffee';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  items: Coffee[] = [];


  constructor(public cartService: CartService) {

    this.cartService.cartItems$
      .subscribe(items => {

        this.items = items;

      });

  }


  total(){

    return this.items.reduce(
      (sum, item) => sum + (item.price * (item.quantity || 1)),
      0
    );

  }

}