
import { Product, Order, SiteSettings } from './types';

const KEYS = {
  PRODUCTS: 'nafs_products',
  ORDERS: 'nafs_orders',
  SETTINGS: 'nafs_settings',
  AUTH: 'nafs_auth',
  ADMIN_CREDS: 'nafs_admin_creds'
};

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Midnight Oud',
    description: 'A deep, woody scent with notes of amber and spice.',
    price: 4500,
    rating: 5,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=600',
    category: 'Oud',
    sku: 'NE-001',
    stock: 24,
    sizes: ['3ml', '6ml', '12ml']
  },
  {
    id: '2',
    name: 'Royal Amber',
    description: 'Warm and inviting with a touch of vanilla sweetness.',
    price: 3800,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600',
    category: 'Amber',
    sku: 'NE-002',
    stock: 12,
    sizes: ['6ml', '12ml']
  },
  {
    id: '3',
    name: 'Black Musk',
    description: 'Intense animalic notes for the bold.',
    price: 5200,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=600',
    category: 'Musk',
    sku: 'NE-003',
    stock: 5,
    sizes: ['3ml', '6ml']
  }
];

const INITIAL_SETTINGS: SiteSettings = {
  websiteName: 'Nafs Essence',
  favicon: 'https://cdn-icons-png.flaticon.com/512/3211/3211234.png',
  primaryColor: '#f4c025',
  secondaryColor: '#231e10',
  fontFamily: 'Manrope',
  isDarkMode: true,
  heroTitle: 'Scent of the Soul',
  heroSubtitle: 'Luxury Perfume Oils for the Distinguished. Experience the depth of tradition mixed with modern elegance.',
  footerText: 'Crafting memories through the finest essences.'
};

const INITIAL_ADMIN = {
  username: 'admin',
  password: 'password123'
};

export const db = {
  getProducts: (): Product[] => {
    const data = localStorage.getItem(KEYS.PRODUCTS);
    return data ? JSON.parse(data) : INITIAL_PRODUCTS;
  },
  saveProducts: (products: Product[]) => {
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  },
  getOrders: (): Order[] => {
    const data = localStorage.getItem(KEYS.ORDERS);
    return data ? JSON.parse(data) : [];
  },
  saveOrders: (orders: Order[]) => {
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
  },
  getSettings: (): SiteSettings => {
    const data = localStorage.getItem(KEYS.SETTINGS);
    return data ? JSON.parse(data) : INITIAL_SETTINGS;
  },
  saveSettings: (settings: SiteSettings) => {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  },
  getAdminCreds: () => {
    const data = localStorage.getItem(KEYS.ADMIN_CREDS);
    return data ? JSON.parse(data) : INITIAL_ADMIN;
  },
  saveAdminCreds: (creds: typeof INITIAL_ADMIN) => {
    localStorage.setItem(KEYS.ADMIN_CREDS, JSON.stringify(creds));
  }
};
