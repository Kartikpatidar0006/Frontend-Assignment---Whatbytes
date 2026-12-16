export type Category = "Electronics" | "Clothing" | "Home";

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  category: Category;
  brand: string;
  rating: number;
  image: string;
  images?: string[];
  reviews?: Review[];
}
