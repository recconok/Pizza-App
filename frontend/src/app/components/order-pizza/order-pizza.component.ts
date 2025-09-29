import { Component, OnInit } from '@angular/core';
import { PizzaService } from '../shared/services/pizza.service';
import { Pizza } from '../shared/models/pizza.model';
import { CommonModule } from '@angular/common';
import { CartService } from '../shared/services/cart.service';

@Component({
  selector: 'app-order-pizza',
  imports: [CommonModule],
  templateUrl: './order-pizza.component.html',
  styleUrl: './order-pizza.component.css'
})
export class OrderPizzaComponent implements OnInit {
  pizzas: Pizza[] = [];

  constructor(private pizzaService: PizzaService ,private cartService:CartService) { }

  ngOnInit(): void {
    this.pizzaService.getPizzas().subscribe(data => {
      this.pizzas = data;
    });
  }
    addToCart(pizza: Pizza) {
    this.cartService.addToCart(pizza);
    alert(`${pizza.name} has been added to your cart!`);
  }
}
