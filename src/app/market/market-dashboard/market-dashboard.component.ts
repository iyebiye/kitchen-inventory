import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MarketService } from '../services/market.service';
import { MarketItem } from '../models/market-item';
import { RouterModule } from '@angular/router';
import { ExportService } from '../services/export.service';

@Component({
  selector: 'app-market-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './market-dashboard.component.html',
  styleUrl: './market-dashboard.component.css'
})
export class MarketDashboardComponent {

  items: MarketItem[] = [];
  showMarketList = false;

  constructor(
    private marketService: MarketService,
    private exportService: ExportService) {
  this.loadItems();

  this.marketService.subscribe(() => {
    this.loadItems();
  });
}

  loadItems() {
    this.items = this.marketService.getItems();
  }

  getGrandTotal(): number {
    return this.marketService.getGrandTotal();
  }

  getCategoryTotal(category: string): number {
    return this.marketService.getCategoryTotal(category);
  }

  toggleStock(item: any) {
  item.inStock = !item.inStock;
  this.marketService.markOutOfStock(item.id);
  this.loadItems();
}

editPrice(item: any) {
  const newPrice = prompt('Enter new price:', item.price);

  if (newPrice !== null) {
    const priceNumber = Number(newPrice);

    if (!isNaN(priceNumber)) {
      this.marketService.updatePrice(item.id, priceNumber);
      this.loadItems();
    }
  }
}

format(value: number): string {
  return new Intl.NumberFormat('en-NG').format(value);
}

getShoppingList(): MarketItem[] {
    return this.items.filter(item => item.inStock === false);
}

getGroupedShoppingList() {
  return this.marketService.getGroupedShoppingList();
}

exportPDF() {
  this.exportService.exportToPDF(this.items);
}

exportExcel() {
  this.exportService.exportToExcel(this.items);
}

}