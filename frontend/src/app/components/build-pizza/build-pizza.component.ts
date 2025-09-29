import { Component, OnInit } from '@angular/core';
import { PizzaService } from '../shared/services/pizza.service';
import { Ingredient } from '../shared/models/ingredient.model';
import { CommonModule } from '@angular/common';
import { CartService } from '../shared/services/cart.service';
import { FormsModule } from '@angular/forms';
import { CustomPizza } from '../shared/models/custom-pizza.model';

@Component({
  selector: 'app-build-pizza',
  imports: [CommonModule,FormsModule],
  templateUrl: './build-pizza.component.html',
  styleUrl: './build-pizza.component.css'
})
export class BuildPizzaComponent implements OnInit {
    ingredients: Ingredient[] = [];
  selectedIngredients: Ingredient[] = [];
  totalCost = 0;

  constructor(private pizzaService: PizzaService, private cartService: CartService) { }

  ngOnInit(): void {
    this.pizzaService.getIngredients().subscribe(data => {
      this.ingredients = data;
    });
  }

  toggleIngredient(ingredient: Ingredient, event: any) {
    if (event.target.checked) {
      this.selectedIngredients.push(ingredient);
    } else {
      this.selectedIngredients = this.selectedIngredients.filter(item => item.id !== ingredient.id);
    }
    this.calculateTotal();
  }

  calculateTotal() {
    // Assuming the base cost of a pizza is 80, as seen in the image.
    this.totalCost = this.selectedIngredients.reduce((sum, item) => sum + item.price, 80);
  }

  buildPizza() {
    const customPizza: CustomPizza = { // Explicitly declare the type as CustomPizza
      name: 'Custom Pizza',
      price: this.totalCost,
      topping: this.selectedIngredients.map(ing => ing.tname)
    };
    this.cartService.addToCart(customPizza);
    alert(`Your custom pizza with a total cost of ₹${this.totalCost} has been added to the cart!`);
  }
}
