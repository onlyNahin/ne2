
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { SiteSettings, AuthState, Product, Order } from './types';
import { db } from './db';

// Pages
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import Checkout from './pages/Checkout';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminOrders from './pages/AdminOrders';
import AdminInventory from './pages/AdminInventory';
import AdminCustomizer from './pages/AdminCustomizer';

// Contexts
interface AppContextType {
  settings: SiteSettings;
  setSettings: (s: SiteSettings) => void;
  products: Product[];
  setProducts: (p: Product[]) => void;
  orders: Order[];
  setOrders: (o: Order[]) => void;
  auth: AuthState;
  setAuth: (a: AuthState) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

const App: React.FC = () => {
  const [settings, setSettingsState] = useState<SiteSettings>(db.getSettings());
  const [products, setProductsState] = useState<Product[]>(db.getProducts());
  const [orders, setOrdersState] = useState<Order[]>(db.getOrders());
  const [auth, setAuth] = useState<AuthState>({ isAuthenticated: false, username: null });

  const setSettings = (s: SiteSettings) => {
    setSettingsState(s);
    db.saveSettings(s);
  };

  const setProducts = (p: Product[]) => {
    setProductsState(p);
    db.saveProducts(p);
  };

  const setOrders = (o: Order[]) => {
    setOrdersState(o);
    db.saveOrders(o);
  };

  // Sync favicon and font
  useEffect(() => {
    document.title = settings.websiteName;
    let link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.getElementsByTagName('head')[0].appendChild(link);
    }
    link.href = settings.favicon;

    document.documentElement.style.fontFamily = settings.fontFamily + ', sans-serif';
    if (settings.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  return (
    <AppContext.Provider value={{ settings, setSettings, products, setProducts, orders, setOrders, auth, setAuth }}>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<ProductList />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Protected Routes */}
          <Route 
            path="/admin/*" 
            element={
              auth.isAuthenticated ? (
                <Routes>
                  <Route path="/" element={<AdminDashboard />} />
                  <Route path="/orders" element={<AdminOrders />} />
                  <Route path="/inventory" element={<AdminInventory />} />
                  <Route path="/customizer" element={<AdminCustomizer />} />
                </Routes>
              ) : (
                <Navigate to="/admin/login" />
              )
            } 
          />
        </Routes>
      </HashRouter>
    </AppContext.Provider>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default App;
