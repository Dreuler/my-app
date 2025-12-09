import { Injectable, Inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Cart {

  private cart: any[] = [];
  
  private cartItems = new BehaviorSubject<any[]>([]);
  cartItems$ = this.cartItems.asObservable();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {

    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('carrito');
      this.cart = saved ? JSON.parse(saved) : [];
      this.cartItems.next(this.cart);
    } else {
      this.cart = [];
      this.cartItems.next([]);
    }
  }

  private saveCart() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('carrito', JSON.stringify(this.cart));
    }
  }

  // ✅ AGREGAR AL CARRITO
  add(item: any) {
    this.cart.push(item);
    this.cartItems.next([...this.cart]);
    this.saveCart();
  }

  // ❌ remove(index) es poco práctico
  // ⭐ mejor remover por ID
  removeById(id: number) {
    this.cart = this.cart.filter(item => item.id !== id);
    this.cartItems.next([...this.cart]);
    this.saveCart();
  }

  clear() {
    this.cart = [];
    this.cartItems.next([]);
    this.saveCart();
  }

  getCart() {
    return this.cartItems$;
  }
}
