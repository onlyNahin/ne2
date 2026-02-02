
import React, { useState } from 'react';
import { useApp } from '../App';
import AdminLayout from '../components/AdminLayout';
import { Product } from '../types';

const AdminInventory: React.FC = () => {
  const { products, setProducts, settings } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    rating: 5,
    image: 'https://picsum.photos/600/800',
    category: '',
    sku: '',
    stock: 0,
    sizes: ['6ml']
  });

  const handleEdit = (p: Product) => {
    setForm(p);
    setEditingId(p.id);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setProducts(products.map(p => p.id === editingId ? { ...p, ...form } as Product : p));
    } else {
      const newProduct: Product = {
        ...form,
        id: `P-${Date.now()}`,
      } as Product;
      setProducts([newProduct, ...products]);
    }
    closeModal();
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setForm({ name: '', description: '', price: 0, rating: 5, image: 'https://picsum.photos/600/800', category: '', sku: '', stock: 0, sizes: ['6ml'] });
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Inventory</h1>
            <p className="text-gray-500">Manage your perfume oils and stock levels.</p>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all shadow-lg active:scale-95"
            style={{ backgroundColor: settings.primaryColor, color: '#000' }}
          >
            <span className="material-symbols-outlined">add</span>
            Add Product
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <div key={product.id} className="bg-[#1a1a1a] rounded-2xl border border-white/5 overflow-hidden group">
              <div className="h-48 relative">
                <img src={product.image} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="" />
                <div className="absolute top-4 right-4 flex gap-2">
                  <button onClick={() => handleEdit(product)} className="size-8 rounded-lg bg-black/60 backdrop-blur flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                  </button>
                  <button onClick={() => handleDelete(product.id)} className="size-8 rounded-lg bg-black/60 backdrop-blur flex items-center justify-center hover:bg-red-500 transition-colors">
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold">{product.name}</h3>
                  <span className="text-xs text-primary font-black" style={{ color: settings.primaryColor }}>৳{product.price}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-[10px] bg-white/5 px-2 py-1 rounded border border-white/10 uppercase font-bold text-gray-500">{product.category}</span>
                  <span className="text-[10px] bg-white/5 px-2 py-1 rounded border border-white/10 uppercase font-bold text-gray-500">Stock: {product.stock}</span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2">{product.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Form */}
        {showModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closeModal}></div>
            <form onSubmit={saveProduct} className="relative z-10 w-full max-w-2xl bg-[#121212] border border-white/10 rounded-2xl p-8 max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold mb-8">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Product Name</label>
                    <input required className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none focus:border-primary" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Price (৳)</label>
                    <input type="number" required className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none focus:border-primary" value={form.price} onChange={e => setForm({...form, price: parseFloat(e.target.value)})} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Category</label>
                    <input className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none focus:border-primary" value={form.category} onChange={e => setForm({...form, category: e.target.value})} />
                  </div>
                </div>

                <div className="space-y-4">
                   <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Stock Count</label>
                    <input type="number" className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none focus:border-primary" value={form.stock} onChange={e => setForm({...form, stock: parseInt(e.target.value)})} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Image URL</label>
                    <input className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none focus:border-primary" value={form.image} onChange={e => setForm({...form, image: e.target.value})} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">SKU</label>
                    <input className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none focus:border-primary" value={form.sku} onChange={e => setForm({...form, sku: e.target.value})} />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 mb-8">
                <label className="text-xs font-bold text-gray-500 uppercase">Description</label>
                <textarea className="h-32 bg-white/5 border border-white/10 rounded-lg p-4 outline-none focus:border-primary resize-none" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
              </div>

              <div className="flex gap-4">
                <button type="button" onClick={closeModal} className="flex-1 h-12 rounded-lg border border-white/10 font-bold hover:bg-white/5">Cancel</button>
                <button type="submit" className="flex-1 h-12 rounded-lg font-bold shadow-lg" style={{ backgroundColor: settings.primaryColor, color: '#000' }}>Save Changes</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminInventory;
