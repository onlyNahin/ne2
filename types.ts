
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  category: string;
  sku: string;
  stock: number;
  sizes: string[]; // e.g., ["3ml", "6ml", "12ml"]
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  email: string;
  mobile: string;
  address: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    size: string;
  }[];
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
}

export interface SiteSettings {
  websiteName: string;
  favicon: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: 'Manrope' | 'Inter' | 'Playfair Display';
  isDarkMode: boolean;
  heroTitle: string;
  heroSubtitle: string;
  footerText: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  username: string | null;
}
