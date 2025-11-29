export interface Brand {
  id: number;
  name: string;
  slug: string;
  image: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  parent_id?: number | null;
  children?: Category[];
}

export interface ProductImage {
  id: number;
  image_url: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  slug: string;
  price: number;
  stock: number;
  discount?: number;
  category?: Category;
  brand?: Brand;
  images?: ProductImage[];
}
