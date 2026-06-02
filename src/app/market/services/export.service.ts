import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { MarketItem } from '../models/market-item';

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  exportToPDF(items: MarketItem[]) {
    const doc = new jsPDF();

    const outOfStockItems = items.filter(item => item.inStock === false);

    doc.setFontSize(14);
    doc.text('Market List (Out of Stock Items)', 10, 10);

    let y = 20;

    outOfStockItems.forEach(item => {
      doc.text(
        `${item.name} | ${item.category} | ${item.quantity} ${item.unit} | ₦${item.total}`,
        10,
        y
      );
      y += 10;
    });

    doc.save('market-list.pdf');
  }

  exportToExcel(items: MarketItem[]) {
    const outOfStockItems = items.filter(item => item.inStock === false);

    const worksheet = XLSX.utils.json_to_sheet(outOfStockItems);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Market List');

    const excelBuffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });

    const data = new Blob([excelBuffer], {
      type: 'application/octet-stream'
    });

    saveAs(data, 'market-list.xlsx');
  }
}