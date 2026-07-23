import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { Coffee } from '../models/coffee';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private platformId = inject(PLATFORM_ID);

  private storageKey = 'cart';

  private cartItems: Coffee[] = [];

  // Navbar cart count
  private cartCount = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCount.asObservable();

  // Cart items
  private cartItemsSubject = new BehaviorSubject<Coffee[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  constructor() {

    if (isPlatformBrowser(this.platformId)) {

      const savedCart = localStorage.getItem(this.storageKey);

      if (savedCart) {

        this.cartItems = JSON.parse(savedCart);

        this.cartItemsSubject.next(this.cartItems);

        this.updateCartCount();

      }

    }

  }

  addToCart(coffee: Coffee) {

    const existingItem = this.cartItems.find(
      item => item.id === coffee.id
    );

    if (existingItem) {

      existingItem.quantity = (existingItem.quantity || 1) + 1;

    } else {

      this.cartItems.push({
        ...coffee,
        quantity: 1
      });

    }

    this.updateCart();

  }

  getCartItems(): Coffee[] {
    return this.cartItems;
  }

  increaseQuantity(coffee: Coffee) {

    coffee.quantity = (coffee.quantity || 1) + 1;

    this.updateCart();

  }

  decreaseQuantity(coffee: Coffee) {

    if ((coffee.quantity || 1) > 1) {

      coffee.quantity = (coffee.quantity || 1) - 1;

    }

    this.updateCart();

  }

  removeItem(coffee: Coffee) {

    this.cartItems = this.cartItems.filter(
      item => item.id !== coffee.id
    );

    this.updateCart();

  }

  private updateCart() {

    if (isPlatformBrowser(this.platformId)) {

      localStorage.setItem(
        this.storageKey,
        JSON.stringify(this.cartItems)
      );

    }

    this.cartItemsSubject.next(this.cartItems);

    this.updateCartCount();

  }

  private updateCartCount() {

    const total = this.cartItems.reduce(
      (sum, item) => sum + (item.quantity || 0),
      0
    );

    this.cartCount.next(total);

  }

}