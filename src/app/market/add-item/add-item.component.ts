import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MarketService } from '../services/market.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-item.component.html',
  styleUrl: './add-item.component.css'
})
export class AddItemComponent {

  item = {
    id: Date.now(),
    name: '',
    category: 'Staples',
    quantity: 1,
    unit: 'kg',
    price: 0,
    total: 0,
    inStock: true
  };

  categories = ['Staples', 'Proteins', 'Cooking Ingredients', 'Household'];
  units = ['kg', 'litre', 'carton', 'bucket', 'basket', 'bag', 'piece'];

  constructor(private marketService: MarketService) {}

  calculateTotal() {
    this.item.total = this.item.price * this.item.quantity;
  }

  addItem() {
    this.calculateTotal();

    this.marketService.addItem({
      ...this.item,
      id: Date.now()
    });

    alert('Item added successfully!');

    // reset form
    this.item = {
      id: Date.now(),
      name: '',
      category: 'Staples',
      quantity: 1,
      unit: 'kg',
      price: 0,
      total: 0,
      inStock: true
    };
  }
}