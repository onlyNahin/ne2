
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import StoreLayout from '../components/StoreLayout';
import { Order } from '../types';

const Checkout: React.FC = () => {
  const { settings, products, orders, setOrders } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const initialProduct = location.state?.product || products[0];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    productId: initialProduct?.id || '',
    size: initialProduct?.sizes[0] || '6ml',
    quantity: 1
  });

  const selectedProduct = products.find(p => p.id === formData.productId);
  const total = selectedProduct ? selectedProduct.price * formData.quantity : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    const newOrder: Order = {
      id: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customerId: `C-${Date.now()}`,
      customerName: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      address: formData.address,
      items: [{
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        quantity: formData.quantity,
        price: selectedProduct.price,
        size: formData.size
      }],
      total: total,
      status: 'Pending',
      date: new Date().toLocaleDateString()
    };

    setOrders([newOrder, ...orders]);
    alert('Order placed successfully!');
    navigate('/');
  };

  return (
    <StoreLayout>
      <div className="max-w-7xl mx-auto py-16 px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Order Form */}
          <div className="flex-1">
            <h1 className="text-4xl font-black mb-10">Complete Your Order</h1>
            <form onSubmit={handleSubmit} className="space-y-8">
              <section className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary" style={{ color: settings.primaryColor }}>person</span>
                  Customer Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    required 
                    placeholder="Full Name" 
                    className="w-full h-12 bg-white/5 border border-white/10 rounded-lg px-4 focus:border-primary outline-none"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                  <input 
                    required 
                    placeholder="Mobile Number" 
                    className="w-full h-12 bg-white/5 border border-white/10 rounded-lg px-4 focus:border-primary outline-none"
                    value={formData.mobile}
                    onChange={e => setFormData({...formData, mobile: e.target.value})}
                  />
                </div>
                <input 
                  required 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full h-12 bg-white/5 border border-white/10 rounded-lg px-4 focus:border-primary outline-none"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </section>

              <section className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary" style={{ color: settings.primaryColor }}>local_shipping</span>
                  Delivery Address
                </h3>
                <textarea 
                  required 
                  placeholder="Street Address, City, Zip Code" 
                  className="w-full h-32 bg-white/5 border border-white/10 rounded-lg p-4 focus:border-primary outline-none"
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                />
              </section>

              <section className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary" style={{ color: settings.primaryColor }}>inventory_2</span>
                  Order Info
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <select 
                    className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none"
                    value={formData.productId}
                    onChange={e => setFormData({...formData, productId: e.target.value})}
                  >
                    {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                  <select 
                    className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none"
                    value={formData.size}
                    onChange={e => setFormData({...formData, size: e.target.value})}
                  >
                    {selectedProduct?.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <input 
                    type="number" 
                    min="1" 
                    className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none"
                    value={formData.quantity}
                    onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})}
                  />
                </div>
              </section>

              <button 
                type="submit" 
                className="w-full h-14 rounded-lg font-bold text-lg hover:brightness-110 active:scale-95 transition-all shadow-lg"
                style={{ backgroundColor: settings.primaryColor, color: '#000' }}
              >
                Place Order • ৳{total}
              </button>
            </form>
          </div>

          {/* Order Summary Card */}
          <div className="lg:w-96">
            <div className="sticky top-24 p-8 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-xl font-bold mb-6">Summary</h3>
              {selectedProduct && (
                <div className="flex gap-4 mb-6">
                  <div className="size-20 rounded-lg overflow-hidden shrink-0 border border-white/10">
                    <img src={selectedProduct.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold">{selectedProduct.name}</p>
                    <p className="text-sm text-gray-500">{formData.size} x {formData.quantity}</p>
                  </div>
                </div>
              )}
              <div className="space-y-3 pt-6 border-t border-white/10">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>৳{total}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-primary" style={{ color: settings.primaryColor }}>Free</span>
                </div>
                <div className="flex justify-between text-2xl font-black text-white pt-3">
                  <span>Total</span>
                  <span>৳{total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
};

export default Checkout;
