import { Injectable } from '@angular/core';
import { Coffee } from '../models/coffee';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cart: Coffee[] = [];

  addToCart(coffee: Coffee) {

    const item = this.cart.find(c => c.id === coffee.id);

    if (item) {
      item.quantity!++;
    } else {
      this.cart.push({
        ...coffee,
        quantity: 1
      });
    }

  }

  getCart() {
    return this.cart;
  }

  increaseQuantity(coffee: Coffee) {
    coffee.quantity!++;
  }

  decreaseQuantity(coffee: Coffee) {

    if (coffee.quantity! > 1) {

      coffee.quantity!--;

    } else {

      this.removeItem(coffee);

    }

  }

  removeItem(coffee: Coffee) {

    this.cart = this.cart.filter(c => c.id !== coffee.id);

  }

  clearCart() {
    this.cart = [];
  }

}