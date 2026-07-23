import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { Menu } from './components/menu/menu';
import { Cart } from './components/cart/cart';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Checkout } from './components/checkout/checkout';
import { Products } from './components/products/products';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },

  {
    path: 'menu',
    component: Menu
  },

  {
    path: 'products',
    component: Products
  },

  {
    path: 'cart',
    component: Cart
  },

{
  path: 'register',
  component: Register
},
{
  path: 'login',
  component: Login
},

  {
    path: 'checkout',
    component: Checkout
  },

  {
    path: '**',
    redirectTo: ''
  }
];