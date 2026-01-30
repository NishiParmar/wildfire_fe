import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor( private router : Router) { }

  checkToken() {
    if (localStorage.getItem('access_token')){
      return true
    }
    return false
  }

  clearStorage(){
    localStorage.clear();
  }

  redirectLogin(){
    this.router.navigate(['/login']);
  }

  getToken(){
    return localStorage.getItem('access_token');
  }
}
