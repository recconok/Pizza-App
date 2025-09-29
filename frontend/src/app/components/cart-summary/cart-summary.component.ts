import { Component, OnInit,Output,EventEmitter } from '@angular/core';
import { CartService } from '../shared/services/cart.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-cart-summary',
  imports: [CommonModule],
  templateUrl: './cart-summary.component.html',
  styleUrl: './cart-summary.component.css'
})
export class CartSummaryComponent implements OnInit {
 cartItems: any[] = [];
  totalCost = 0;
@Output() close = new EventEmitter<void>();
  constructor(private cartService: CartService) { }

  ngOnInit(): void {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
      this.calculateTotalCost();
    });
  }

  calculateTotalCost() {
    this.totalCost = this.cartItems.reduce((sum, item) => sum + item.price, 0);
  }
  closeCart() {
    this.close.emit();
  }
}
