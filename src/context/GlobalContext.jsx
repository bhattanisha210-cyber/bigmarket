import React, { createContext, useContext, useState, useEffect } from 'react';
import { inventoryData as initialInventory, salesHistory as initialSalesHistory, staffData as initialStaffData, deliveryOrders as initialDeliveryOrders, customerFeedback as initialFeedback, activeOffers as initialOffers } from '../data/mockData';

const GlobalContext = createContext();

export const useGlobalContext = () => useContext(GlobalContext);

export const GlobalProvider = ({ children }) => {
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem('bigmarket_inventory');
    return saved ? JSON.parse(saved) : initialInventory;
  });

  const [salesHistory, setSalesHistory] = useState(() => {
    const saved = localStorage.getItem('bigmarket_sales');
    return saved ? JSON.parse(saved) : initialSalesHistory;
  });

  const [staff, setStaff] = useState(() => {
    const saved = localStorage.getItem('bigmarket_staff');
    return saved ? JSON.parse(saved) : initialStaffData;
  });

  const [deliveryOrders, setDeliveryOrders] = useState(() => {
    const saved = localStorage.getItem('bigmarket_delivery');
    return saved ? JSON.parse(saved) : initialDeliveryOrders;
  });

  const [feedback, setFeedback] = useState(() => {
    const saved = localStorage.getItem('bigmarket_feedback');
    return saved ? JSON.parse(saved) : initialFeedback;
  });

  const [activeOffers, setActiveOffers] = useState(() => {
    const saved = localStorage.getItem('bigmarket_offers');
    return saved ? JSON.parse(saved) : initialOffers;
  });

  // Persist state to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('bigmarket_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('bigmarket_sales', JSON.stringify(salesHistory));
  }, [salesHistory]);

  useEffect(() => {
    localStorage.setItem('bigmarket_staff', JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    localStorage.setItem('bigmarket_delivery', JSON.stringify(deliveryOrders));
  }, [deliveryOrders]);

  useEffect(() => {
    localStorage.setItem('bigmarket_feedback', JSON.stringify(feedback));
  }, [feedback]);

  useEffect(() => {
    localStorage.setItem('bigmarket_offers', JSON.stringify(activeOffers));
  }, [activeOffers]);

  // Compute notifications dynamically
  const getNotifications = () => {
    const notifs = [];
    
    // Low stock alerts
    inventory.filter(item => item.stock < 10).forEach(item => {
      notifs.push({
        id: `stock-${item.id}`,
        type: 'alert',
        title: 'Low Stock Alert',
        message: `${item.name} is running low (${item.stock} left)`,
        time: 'Just now'
      });
    });

    // Recent Sales
    salesHistory.slice(0, 3).forEach(sale => {
      notifs.push({
        id: `sale-${sale.id}`,
        type: 'sale',
        title: 'Payment Received',
        message: `Sale #${sale.id} - Rs. ${sale.revenue.toLocaleString()}`,
        time: sale.time
      });
    });

    // Recent Feedback
    feedback.slice(0, 2).forEach(fb => {
      notifs.push({
        id: `fb-${fb.id}`,
        type: 'review',
        title: 'New Customer Review',
        message: `${fb.customerName} gave ${fb.rating} stars`,
        time: fb.date
      });
    });

    // Pending Deliveries
    deliveryOrders.filter(d => d.status === 'Pending').forEach(del => {
      notifs.push({
        id: `del-${del.id}`,
        type: 'delivery',
        title: 'New Delivery Order',
        message: `Order for ${del.customerName} to ${del.address}`,
        time: 'Pending'
      });
    });

    return notifs;
  };

  const processCheckout = (cart, customerInfo, paymentInfo, deliveryInfo, revenue, discount, tax) => {
    // Calculate profit (assuming a flat 20% margin on the net revenue for simplicity)
    const profit = revenue * 0.20;
    
    // Deduct stock
    const updatedInventory = [...inventory];
    cart.forEach(cartItem => {
      const itemIndex = updatedInventory.findIndex(item => item.id === cartItem.id);
      if (itemIndex > -1) {
        updatedInventory[itemIndex] = {
          ...updatedInventory[itemIndex],
          stock: Math.max(0, updatedInventory[itemIndex].stock - cartItem.qty),
          status: (updatedInventory[itemIndex].stock - cartItem.qty) === 0 ? 'out-stock' : (updatedInventory[itemIndex].stock - cartItem.qty) < 10 ? 'low-stock' : 'in-stock'
        };
      }
    });
    setInventory(updatedInventory);

    // Create Delivery Order if applicable
    if (deliveryInfo && deliveryInfo.isDelivery) {
      const newDelivery = {
        id: `DEL-${Math.floor(100 + Math.random() * 900)}`,
        customerName: customerInfo.name || 'Walk-in',
        address: customerInfo.address || 'N/A',
        phone: customerInfo.phone || 'N/A',
        total: revenue, // Grand total
        status: 'Pending',
        deliveryTime: 'Today, ASAP',
        deliveryFee: deliveryInfo.fee,
        tip: deliveryInfo.tip || 0
      };
      setDeliveryOrders(prev => [newDelivery, ...prev]);
    }

    // Add to sales history
    const now = new Date();
    const newTransaction = {
      id: `TRX-${Date.now().toString().slice(-4)}`,
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      revenue: revenue,
      profit: profit,
      paymentMethod: paymentInfo.method,
      customer: customerInfo.name || 'Walk-in',
      customerPhone: customerInfo.phone || 'N/A',
      customerAddress: customerInfo.address || 'N/A',
      products: cart.map(item => ({ id: item.id, name: item.name, qty: item.qty, price: item.price })),
      cardLast4: paymentInfo.cardLast4 || null
    };
    
    setSalesHistory(prev => [newTransaction, ...prev]);
    return newTransaction;
  };

  const updateStaffRole = (staffId, newRole) => {
    setStaff(prev => prev.map(s => s.id === staffId ? { ...s, role: newRole } : s));
  };

  const addStaff = (staffData) => {
    const newId = `EMP-${Math.floor(100 + Math.random() * 900)}`;
    const newStaff = {
      id: newId,
      ...staffData
    };
    setStaff(prev => [...prev, newStaff]);
  };

  const removeStaff = (staffId) => {
    setStaff(prev => prev.filter(s => s.id !== staffId));
  };

  const updateStock = (productId, quantityToAdd) => {
    setInventory(prev => prev.map(item => {
      if (item.id === productId) {
        const newStock = item.stock + quantityToAdd;
        return {
          ...item,
          stock: newStock,
          status: newStock === 0 ? 'out-stock' : newStock < 10 ? 'low-stock' : 'in-stock'
        };
      }
      return item;
    }));
  };

  const addProduct = (productData) => {
    const newId = `PRD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newProduct = {
      id: newId,
      name: productData.name,
      category: productData.category,
      price: Number(productData.price),
      stock: Number(productData.stock),
      status: Number(productData.stock) === 0 ? 'out-stock' : Number(productData.stock) < 10 ? 'low-stock' : 'in-stock'
    };
    setInventory(prev => [newProduct, ...prev]);
  };

  return (
    <GlobalContext.Provider value={{
      inventory,
      salesHistory,
      staff,
      deliveryOrders,
      feedback,
      activeOffers,
      processCheckout,
      updateStaffRole,
      addStaff,
      removeStaff,
      updateStock,
      addProduct,
      notifications: getNotifications()
    }}>
      {children}
    </GlobalContext.Provider>
  );
};
