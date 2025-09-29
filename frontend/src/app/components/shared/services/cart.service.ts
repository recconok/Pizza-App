import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Pizza } from '../models/pizza.model';
import { Ingredient } from '../models/ingredient.model';
import { CustomPizza } from '../models/custom-pizza.model';

type CartItem = Pizza | Ingredient | CustomPizza;

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  constructor() { }

  addToCart(item: CartItem) {
    const currentItems = this.cartItemsSubject.getValue();
    const updatedItems = [...currentItems, item];
    this.cartItemsSubject.next(updatedItems);
  }

  getCartItems(): Observable<CartItem[]> {
    return this.cartItems$;
  }
}
