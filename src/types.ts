export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  mrp: number;
  price: number;
  discount: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  sizes: string[];
  colors: string[];
  description: string;
  material: string;
  stockStatus: 'In Stock' | 'Out of Stock' | 'Low Stock';
  trending?: boolean;
  newArrival?: boolean;
  bestseller?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
}
