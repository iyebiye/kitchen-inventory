import { Injectable } from '@angular/core';
import { MarketItem } from '../models/market-item';

@Injectable({
  providedIn: 'root'
})
export class MarketService {

  private items: MarketItem[] = [];
  private listeners: (() => void)[] = [];

  subscribe(callback: () => void) {
    this.listeners.push(callback);
  }

  private notify() {
    this.listeners.forEach(cb => cb());
  }

  getItems(): MarketItem[] {
    return this.items;
  }

  addItem(item: MarketItem) {
    item.total = item.price * item.quantity;
    this.items.push(item);
    this.notify();
  }

  updatePrice(id: number, newPrice: number) {
    const item = this.items.find(i => i.id === id);
    if (item) {
      item.price = newPrice;
      item.total = item.price * item.quantity;
      this.notify();
    }
  }

  markOutOfStock(id: number) {
    const item = this.items.find(i => i.id === id);
    if (item) {
      item.inStock = false;
      this.notify();
    }
  }

  getCategoryTotal(category: string): number {
    return this.items
      .filter(i => i.category === category)
      .reduce((sum, item) => sum + item.total, 0);
  }

  getGrandTotal(): number {
    return this.items.reduce((sum, item) => sum + item.total, 0);
  }

  formatAmount(value: number): string {
    return new Intl.NumberFormat('en-NG').format(value);
  }

  getGroupedShoppingList() {
  const grouped: { [key: string]: MarketItem[] } = {};

  this.items
    .filter(item => item.inStock === false)
    .forEach(item => {
      if (!grouped[item.category]) {
        grouped[item.category] = [];
      }
      grouped[item.category].push(item);
    });

  return grouped;
}

}