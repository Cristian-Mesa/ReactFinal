export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  price?: number;
  category?: string;
  createdAt?: Date;
}

export interface ProductFilter {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
}
