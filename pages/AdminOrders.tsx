
import React from 'react';
import { useApp } from '../App';
import AdminLayout from '../components/AdminLayout';

const AdminOrders: React.FC = () => {
  const { orders, setOrders, settings } = useApp();

  const handleStatusChange = (id: string, newStatus: any) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Order Management</h1>
            <p className="text-gray-500">Track and manage customer form submissions.</p>
          </div>
        </header>

        <div className="bg-[#1a1a1a] rounded-2xl border border-white/5 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.02] text-gray-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-5">Order Info</th>
                <th className="p-5">Items</th>
                <th className="p-5">Shipping Address</th>
                <th className="p-5">Status</th>
                <th className="p-5">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-white/[0.01]">
                  <td className="p-5">
                    <p className="font-mono text-primary font-black mb-1" style={{ color: settings.primaryColor }}>{order.id}</p>
                    <p className="font-bold">{order.customerName}</p>
                    <p className="text-xs text-gray-500">{order.mobile}</p>
                  </td>
                  <td className="p-5">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="text-xs text-gray-400">
                        {item.productName} ({item.size}) x{item.quantity}
                      </div>
                    ))}
                  </td>
                  <td className="p-5 max-w-xs">
                    <p className="text-xs text-gray-500 leading-relaxed truncate hover:whitespace-normal transition-all">{order.address}</p>
                  </td>
                  <td className="p-5">
                    <select 
                      className="bg-[#121212] border border-white/10 rounded-lg text-xs px-3 py-1 outline-none focus:border-primary"
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="p-5 font-black text-lg">৳{order.total}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={5} className="p-20 text-center text-gray-600">Your order list is empty.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminOrders;
