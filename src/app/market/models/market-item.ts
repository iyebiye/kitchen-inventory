export interface MarketItem {
  id: number;
  name: string;
  category: string;
  quantity: number;
  unit: string; // kg, litre, carton, bucket, etc.
  price: number;
  total: number;
  inStock: boolean;
}