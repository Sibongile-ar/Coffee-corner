import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private storageKey = 'users';
  private loggedUserKey = 'loggedInUser';

  private platformId = inject(PLATFORM_ID);


  register(user: User): boolean {

    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }


    const users = this.getUsers();


    const exists = users.find(
      u => u.email === user.email
    );


    if (exists) {

      return false;

    }


    users.push(user);


    localStorage.setItem(
      this.storageKey,
      JSON.stringify(users)
    );


    return true;

  }




  getUsers(): User[] {


    if (!isPlatformBrowser(this.platformId)) {

      return [];

    }


    return JSON.parse(
      localStorage.getItem(this.storageKey) || '[]'
    );

  }




  login(email: string, password: string): boolean {


    if (!isPlatformBrowser(this.platformId)) {

      return false;

    }


    const users = this.getUsers();


    const user = users.find(
      u =>
      u.email === email &&
      u.password === password
    );



    if(user){


      localStorage.setItem(
        this.loggedUserKey,
        JSON.stringify(user)
      );


      return true;

    }


    return false;

  }





  getLoggedInUser(): User | null {


    if (!isPlatformBrowser(this.platformId)) {

      return null;

    }


    const user =
      localStorage.getItem(this.loggedUserKey);



    return user
      ? JSON.parse(user)
      : null;


  }





  isLoggedIn(): boolean {


    if (!isPlatformBrowser(this.platformId)) {

      return false;

    }


    return localStorage.getItem(
      this.loggedUserKey
    ) !== null;


  }





  logout(){


    if(isPlatformBrowser(this.platformId)){

      localStorage.removeItem(
        this.loggedUserKey
      );

    }


  }


}