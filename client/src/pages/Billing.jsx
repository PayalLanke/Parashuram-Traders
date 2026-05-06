import { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Plus, Trash2, Receipt, FileText } from 'lucide-react';
import API from '../services/api';
import toast from 'react-hot-toast';

export const Billing = () => {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [items, setItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [custRes, prodRes] = await Promise.all([
          API.get('/customers'),
          API.get('/products')
        ]);
        setCustomers(custRes.data);
        setProducts(prodRes.data);
      } catch (error) {
        toast.error('Failed to load initial data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAddItem = () => {
    if (!selectedProduct) return toast.error('Please select a product');
    if (quantity <= 0) return toast.error('Quantity must be greater than 0');

    const product = products.find(p => p._id === selectedProduct);
    if (!product) return;

    if (quantity > product.stock) {
      return toast.error(`Only ${product.stock} items available in stock`);
    }

    const existingItemIndex = items.findIndex(item => item.product._id === product._id);
    if (existingItemIndex >= 0) {
      const newItems = [...items];
      if (newItems[existingItemIndex].quantity + quantity > product.stock) {
         return toast.error(`Cannot exceed available stock (${product.stock})`);
      }
      newItems[existingItemIndex].quantity += quantity;
      setItems(newItems);
    } else {
      setItems([...items, { product, quantity, price: product.price }]);
    }
    
    setSelectedProduct('');
    setQuantity(1);
  };

  const handleRemoveItem = (index) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  const subTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const gst = subTotal * 0.18; // 18% GST
  const total = subTotal + gst;

  const handleGenerateBill = async () => {
    if (!selectedCustomer) return toast.error('Please select a customer');
    if (items.length === 0) return toast.error('Please add at least one item');

    try {
      const payload = {
        customer: selectedCustomer,
        items: items.map(item => ({
          product: item.product._id,
          quantity: item.quantity,
          price: item.price
        })),
        subTotal,
        gst,
        total
      };

      await API.post('/bills', payload);
      toast.success('Bill generated successfully! Stock auto-deducted.');
      
      // Reset form
      setSelectedCustomer('');
      setItems([]);
      
      // Refresh products to show new stock
      const prodRes = await API.get('/products');
      setProducts(prodRes.data);
      
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error generating bill');
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Billing System</h1>
        <p className="text-gray-500 dark:text-gray-400">Create invoices and manage sales</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Invoice Form */}
        <Card glass className="lg:col-span-2 p-6 flex flex-col gap-6">
          <div className="space-y-4 border-b border-gray-200 dark:border-slate-700 pb-6">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <FileText size={20} className="text-[var(--color-primary)]" />
              Invoice Details
            </h2>
            <div>
              <label className="block text-sm font-medium mb-1">Select Customer</label>
              <select 
                value={selectedCustomer} 
                onChange={(e) => setSelectedCustomer(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              >
                <option value="">-- Choose Customer --</option>
                {customers.map(c => <option key={c._id} value={c._id}>{c.name} ({c.phone})</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-4 border-b border-gray-200 dark:border-slate-700 pb-6">
            <h2 className="text-lg font-bold">Add Products</h2>
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">Product</label>
                <select 
                  value={selectedProduct} 
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                >
                  <option value="">-- Choose Product --</option>
                  {products.map(p => (
                    <option key={p._id} value={p._id} disabled={p.stock <= 0}>
                      {p.name} - ₹{p.price} ({p.stock} in stock)
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-32">
                <label className="block text-sm font-medium mb-1">Quantity</label>
                <Input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
              </div>
              <Button onClick={handleAddItem} className="mb-1 h-12 px-6">
                <Plus size={20} /> Add
              </Button>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-4">Invoice Items</h2>
            {items.length === 0 ? (
              <div className="text-center p-8 border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-xl text-gray-500">
                No items added yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-slate-800 text-gray-500 dark:text-gray-400 text-sm">
                      <th className="p-3 font-medium">Product</th>
                      <th className="p-3 font-medium text-center">Qty</th>
                      <th className="p-3 font-medium text-right">Price</th>
                      <th className="p-3 font-medium text-right">Total</th>
                      <th className="p-3 font-medium text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                    {items.map((item, idx) => (
                      <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-slate-800/30">
                        <td className="p-3 font-medium">{item.product.name}</td>
                        <td className="p-3 text-center">{item.quantity}</td>
                        <td className="p-3 text-right">₹{item.price.toFixed(2)}</td>
                        <td className="p-3 text-right font-medium">₹{(item.price * item.quantity).toFixed(2)}</td>
                        <td className="p-3 text-center">
                          <button onClick={() => handleRemoveItem(idx)} className="text-red-500 hover:text-red-700">
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Card>

        {/* Invoice Summary */}
        <Card glass className="p-6 h-fit sticky top-24 bg-white/90 dark:bg-slate-800/90 border-t-4 border-t-[var(--color-primary)]">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Receipt size={24} className="text-[var(--color-primary)]"/> Summary
          </h2>
          
          <div className="space-y-4 text-sm">
            <div className="flex justify-between text-gray-600 dark:text-gray-300">
              <span>Items Count:</span>
              <span className="font-medium text-gray-900 dark:text-white">{items.length}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-300">
              <span>Subtotal:</span>
              <span className="font-medium text-gray-900 dark:text-white">₹{subTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-300">
              <span>GST (18%):</span>
              <span className="font-medium text-gray-900 dark:text-white">₹{gst.toFixed(2)}</span>
            </div>
            
            <div className="pt-4 mt-4 border-t border-gray-200 dark:border-slate-700 flex justify-between items-center">
              <span className="text-lg font-bold">Total:</span>
              <span className="text-2xl font-bold text-[var(--color-primary)]">₹{total.toFixed(2)}</span>
            </div>
          </div>

  <Button onClick={handleGenerateBill} className="w-full mt-8 py-3 text-lg no-print" disabled={items.length === 0 || !selectedCustomer}>
            Generate Bill
          </Button>
          <Button variant="outline" onClick={() => window.print()} className="w-full mt-4 py-3 text-lg no-print">
            Print Invoice
          </Button>
        </Card>
      </div>
    </div>
  );
};
