import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Filter, X } from 'lucide-react';
import { useGlobalContext } from '../context/GlobalContext';

const Inventory = () => {
  const { inventory, updateStock, addProduct } = useGlobalContext();
  const [activeCategory, setActiveCategory] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', category: 'Fresh Produce', price: '', stock: '' });

  const categories = [
    'All', 
    'Grains & Pulses', 
    'Spices & Seasonings', 
    'Dairy, Meat & Frozen', 
    'Beverages & Breakfast', 
    'Household & Personal Care', 
    'Fresh Produce', 
    'Snacks & Biscuits'
  ];

  const filteredData = activeCategory === 'All' ? inventory : inventory.filter(item => item.category === activeCategory);

  const handleRestock = (item) => {
    const qtyStr = window.prompt(`Enter quantity to add to ${item.name}:`, "10");
    if (qtyStr !== null && qtyStr.trim() !== "") {
      const qty = parseInt(qtyStr, 10);
      if (!isNaN(qty) && qty > 0) {
        updateStock(item.id, qty);
      } else {
        alert("Please enter a valid positive number.");
      }
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.stock) {
      alert("Please fill all fields");
      return;
    }
    addProduct(newProduct);
    setNewProduct({ name: '', category: 'Fresh Produce', price: '', stock: '' });
    setIsAddModalOpen(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2>Inventory Management</h2>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          style={{ 
            display: 'flex', alignItems: 'center', gap: 8, 
            padding: '10px 16px', borderRadius: 8, 
            background: 'var(--accent-purple)', border: 'none', 
            color: 'white', cursor: 'pointer', fontWeight: 500
          }}
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, overflowX: 'auto' }}>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '8px 16px',
              borderRadius: 20,
              border: `1px solid ${activeCategory === cat ? 'var(--accent-purple)' : 'var(--border-color)'}`,
              background: activeCategory === cat ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
              color: activeCategory === cat ? 'var(--accent-purple)' : 'var(--text-secondary)',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="data-table-container"
      >
        <table className="data-table">
          <thead>
            <tr>
              <th>Product Code</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price (Rs.)</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id} style={{ background: item.stock === 0 ? 'rgba(239, 68, 68, 0.05)' : 'transparent' }}>
                <td style={{ color: 'var(--text-secondary)' }}>{item.id}</td>
                <td style={{ fontWeight: 500 }}>{item.name}</td>
                <td>
                  <span style={{ padding: '4px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: 4, fontSize: 12 }}>
                    {item.category}
                  </span>
                </td>
                <td>{item.price}</td>
                <td>
                  <span className={`bold-quantity ${item.stock === 0 ? 'qty-low' : item.stock < 15 ? 'qty-low' : 'qty-high'}`}>
                    Qty: {item.stock}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${item.status}`}>
                    {item.status.replace('-', ' ').toUpperCase()}
                  </span>
                </td>
                <td>
                  <button onClick={() => handleRestock(item)} style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--accent-green)', borderRadius: 6, color: 'var(--accent-green)', padding: '6px 12px', cursor: 'pointer', fontWeight: 600 }}>Restock</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'var(--bg-panel)', padding: 32, borderRadius: 16, width: '400px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3>Add New Product</h3>
              <button onClick={() => setIsAddModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontSize: 14 }}>Product Name</label>
                <input 
                  type="text" 
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  className="form-input" 
                  placeholder="e.g. Fresh Apples" 
                  required 
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontSize: 14 }}>Category</label>
                <select 
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  className="form-input"
                >
                  {categories.filter(c => c !== 'All').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: 8, fontSize: 14 }}>Price (Rs.)</label>
                  <input 
                    type="number" 
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                    className="form-input" 
                    placeholder="0" 
                    min="1"
                    required 
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: 8, fontSize: 14 }}>Initial Stock</label>
                  <input 
                    type="number" 
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                    className="form-input" 
                    placeholder="0" 
                    min="1"
                    required 
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: 16, width: '100%', padding: 12 }}>
                Save Product
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Inventory;
