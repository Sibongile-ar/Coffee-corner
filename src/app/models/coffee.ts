export interface Coffee {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  category: string;
  quantity?: number;

  type?: string; // drink or bean
}