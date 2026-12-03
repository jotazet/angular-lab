export interface Restaurant {
  id: number;
  name: string;
  description: string;
  cuisine: string;
  imageUrl: string;
  rating: number;
  deliveryTimeMin: number;
  deliveryTimeMax: number;
  deliveryFee: number;
  minimumOrderValue: number;
  isActive: boolean;
  address: string;
}

// GET /restaurants/:id/menus
export interface Menu {
  id: number;
  restaurantId: number;
  name: string;
}

// GET /menus/:id/categories
export interface Category {
  id: number;
  menuId: number;
  name: string;
}

// GET /categories/:id/products
export interface Product {
  id: number;
  categoryId: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  isAvailable: boolean;
}
