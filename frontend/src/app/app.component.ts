import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { HomeComponent } from './components/home/home.component';
import { OrderPizzaComponent } from './components/order-pizza/order-pizza.component';
import { BuildPizzaComponent } from './components/build-pizza/build-pizza.component';
import { CartSummaryComponent } from './components/cart-summary/cart-summary.component';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [CommonModule,
    RouterOutlet,
    RouterLink,
    HttpClientModule,
    HomeComponent,
    OrderPizzaComponent,
    BuildPizzaComponent,CartSummaryComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
  showCart=false
  viewCart() {
    this.showCart = true;
  }
  
  closeCart() {
    this.showCart = false;
  }
}
