import { Injectable } from '@angular/core';
import { Coffee } from '../models/coffee';

@Injectable({
  providedIn: 'root'
})
export class CoffeeService {

  // Drinks for Menu page
  coffees: Coffee[] = [

    {
      id: 1,
      name: 'Caramel Latte',
      description: 'Espresso with steamed milk and caramel syrup.',
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800',
      price: 55,
      rating: 4.8,
      category: 'Hot Coffee'
    },

    {
      id: 2,
      name: 'Cappuccino',
      description: 'Creamy cappuccino with rich espresso.',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800',
      price: 48,
      rating: 4.7,
      category: 'Hot Coffee'
    },

    {
      id: 3,
      name: 'Mocha',
      description: 'Chocolate blended with espresso.',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800',
      price: 60,
      rating: 4.9,
      category: 'Speciality'
    },

    {
      id: 4,
      name: 'Iced Coffee',
      description: 'Cold brewed coffee served over ice.',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800',
      price: 45,
      rating: 4.6,
      category: 'Cold Coffee'
    }

  ];


  // Coffee bean products for Products page
  products: Coffee[] = [

    {
      id: 101,
      name: 'Malaiwan Gold Coffee Beans',
      description: '100% pure Arabica coffee beans with a smooth rich flavour.',
      image: 'https://tribecoffee.co.za/cdn/shop/files/MG1_ad0cd7b0-cd4e-4326-b17b-96fc253dd983.jpg?v=1760373970&width=1296',
      price: 120,
      rating: 4.9,
      category: 'Coffee Beans'
    },

    {
      id: 102,
      name: 'Tribe Espresso Blend',
      description: 'A strong espresso blend perfect for coffee machines.',
      image: 'https://tribecoffee.co.za/cdn/shop/files/EB1_c427097e-4dcd-4c79-afac-16e34f8a8224.jpg?v=1760373789&width=1296',
      price: 150,
      rating: 4.8,
      category: 'Coffee Beans'
    },

    {
      id: 103,
      name: 'Lovers Blend',
      description: 'A full-bodied espresso that lingers like a love story',
      image: 'https://tribecoffee.co.za/cdn/shop/files/LB1_63970c6f-cbd4-4e83-b0c0-d4a752542bc4.jpg?v=1760373892&width=1296.jpg',
      price: 135,
      rating: 4.7,
      category: 'Coffee Beans'
    },

      {
      id: 104,
      name: 'Sunday Morning Blend',
      description: 'Meet the bold blend that defies expectations and ignites your senses it lingers like a love story.',
      image: 'https://tribecoffee.co.za/cdn/shop/files/SM1_9fb47ceb-d271-45e4-adc6-2a9559f0bbe9.jpg?v=1760373932&width=1296',
      price: 160,
      rating: 4.9,
      category: 'Coffee Beans'
    },

        {
      id: 105,
      name: 'Sunday Morning Blend',
      description: 'Sweet, smooth, and juicy, its perfect for late-night sipping or caffeine-sensitive coffee lovers.',
      image: 'https://tribecoffee.co.za/cdn/shop/files/DC1_e24d152f-ad28-4683-b1ad-e58c6432a609.jpg?v=1760373837&width=1296',
      price: 180,
      rating: 4.64,
      category: 'Coffee Beans'
    },

         {
      id: 106,
      name: 'Guatemala Chocolate Block',
      description: 'New coffee crush: a bold, chocolatey delight crafted for the rule-breakers and dream-chasers. ',
      image: 'https://tribecoffee.co.za/cdn/shop/files/GCB1_5cc79aa0-2d6d-40d8-9e14-5799aac9edc8.jpg?v=1760374005&width=1296',
      price: 135,
      rating: 4.2,
      category: 'Coffee Beans'
    }

  ];


  getCoffees(): Coffee[] {
    return this.coffees;
  }


  getProducts(): Coffee[] {
    return this.products;
  }

}