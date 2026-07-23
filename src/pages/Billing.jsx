import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGlobalContext } from '../context/GlobalContext';
import { Plus, Minus, Trash2, Printer, ShoppingCart, User, Phone, MapPin, Wallet, CreditCard, Smartphone } from 'lucide-react';

const Billing = () => {
  const { inventory, processCheckout, activeOffers } = useGlobalContext();
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  
  // Delivery
  const [isDelivery, setIsDelivery] = useState(false);
  const [distanceKm, setDistanceKm] = useState('');
  
  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [cardNumber, setCardNumber] = useState('4111 1111 1111 1111');

  const handleAddToCart = (product) => {
    if (product.stock === 0) return;
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, amount) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.qty + amount;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Calculate totals and apply basic offer logic
  let subtotal = 0;
  let discount = 0;

  cart.forEach(item => {
    let itemTotal = item.price * item.qty;
    subtotal += itemTotal;

    // Apply active offers
    activeOffers.forEach(offer => {
      if (offer.type === 'category_discount' && item.category === offer.target) {
        discount += itemTotal * offer.value;
      } else if (offer.type === 'bogo' && item.id === offer.target) {
        // Simple BOGO logic: every 2nd item is free
        const freeItems = Math.floor(item.qty / 2);
        discount += freeItems * item.price;
      } else if (offer.type === 'flat_discount' && item.id === offer.target) {
        discount += offer.value * item.qty;
      }
    });
  });

  const tax = (subtotal - discount) * 0.13; // 13% VAT
  const deliveryFee = isDelivery && distanceKm ? 50 + (Number(distanceKm) * 20) : 0;
  const grandTotal = (subtotal - discount) + tax + deliveryFee;

  const displayProducts = inventory.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    const customerInfo = { name: customerName, phone: customerPhone, address: customerAddress };
    const paymentInfo = { 
      method: paymentMethod, 
      cardLast4: paymentMethod === 'Credit Card' ? cardNumber.slice(-4) : null 
    };
    
    if (isDelivery && !distanceKm) {
      alert("Please enter the delivery distance in km.");
      return;
    }

    const deliveryInfo = { 
      isDelivery, 
      distance: Number(distanceKm), 
      fee: deliveryFee, 
      tip: 0 
    };

    const newTrx = processCheckout(cart, customerInfo, paymentInfo, deliveryInfo, grandTotal, discount, tax);

    alert(`Bill generated successfully for ${customerName || 'Walk-in Customer'}.\nReceipt #: ${newTrx.id}\nPayment: ${paymentMethod}\nTotal: Rs. ${grandTotal.toFixed(2)}`);
    setCart([]);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setIsDelivery(false);
    setDistanceKm('');
    setPaymentMethod('Cash');
    setCardNumber('4111 1111 1111 1111');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2>Point of Sale (POS)</h2>
      </div>

      <div className="billing-layout">
        {/* Products Section */}
        <div className="pos-products">
          <input 
            type="text" 
            placeholder="Search products..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: 12,
              border: '1px solid var(--border-color)',
              background: 'var(--bg-dark)',
              color: 'white',
              outline: 'none',
              marginBottom: 16
            }}
          />
          
          <div className="product-grid" style={{ marginTop: 0 }}>
            {displayProducts.map(product => {
              // Check if product has offer
              const hasOffer = activeOffers.some(o => o.target === product.category || o.target === product.id);
              
              return (
                <div 
                  key={product.id} 
                  className="pos-product-card"
                  style={{ 
                    opacity: product.stock === 0 ? 0.5 : 1, 
                    pointerEvents: product.stock === 0 ? 'none' : 'auto',
                    position: 'relative',
                    display: 'flex', flexDirection: 'column'
                  }}
                >
                  {hasOffer && (
                    <div style={{ position: 'absolute', top: -8, right: -8, background: 'var(--accent-purple)', color: 'white', fontSize: 10, padding: '2px 8px', borderRadius: 10, fontWeight: 'bold' }}>
                      Offer
                    </div>
                  )}
                  <div style={{ fontWeight: 500, marginBottom: 8, fontSize: 14, flex: 1 }}>{product.name}</div>
                  <div style={{ color: 'var(--accent-green)', fontWeight: 600 }}>Rs. {product.price}</div>
                  <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className={`bold-quantity ${product.stock === 0 ? 'qty-low' : product.stock < 15 ? 'qty-low' : 'qty-high'}`} style={{ fontSize: 12, padding: '2px 8px' }}>
                      Qty: {product.stock}
                    </span>
                  </div>
                  
                  <button 
                    onClick={() => handleAddToCart(product)}
                    style={{ 
                      marginTop: 12, padding: '8px', borderRadius: 8, 
                      background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', 
                      color: 'var(--accent-blue)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                      fontWeight: 500, transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-blue)'; e.currentTarget.style.color = 'white'; }}
                    onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)'; e.currentTarget.style.color = 'var(--accent-blue)'; }}
                  >
                    <ShoppingCart size={14} /> Add to Cart
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        {/* Cart & Customer Section */}
        <div className="pos-cart" style={{ padding: '20px', gap: '16px' }}>
          
          {/* Customer Details Form */}
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: 16, borderRadius: 12, border: '1px solid var(--border-color)' }}>
            <h4 style={{ marginBottom: 12, fontSize: 14, color: 'var(--text-secondary)' }}>Customer Details</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-dark)', borderRadius: 8, padding: '0 12px', border: '1px solid var(--border-color)' }}>
                <User size={14} color="var(--text-secondary)" />
                <input type="text" placeholder="Name" value={customerName} onChange={e=>setCustomerName(e.target.value)} style={{ flex: 1, background: 'transparent', border: 'none', color: 'white', padding: '8px', outline: 'none', fontSize: 13 }} />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-dark)', borderRadius: 8, padding: '0 12px', border: '1px solid var(--border-color)', flex: 1 }}>
                  <Phone size={14} color="var(--text-secondary)" />
                  <input type="text" placeholder="Phone" value={customerPhone} onChange={e=>setCustomerPhone(e.target.value)} style={{ width: '100%', background: 'transparent', border: 'none', color: 'white', padding: '8px', outline: 'none', fontSize: 13 }} />
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-dark)', borderRadius: 8, padding: '0 12px', border: '1px solid var(--border-color)' }}>
                <MapPin size={14} color="var(--text-secondary)" />
                <input type="text" placeholder="Address" value={customerAddress} onChange={e=>setCustomerAddress(e.target.value)} style={{ flex: 1, background: 'transparent', border: 'none', color: 'white', padding: '8px', outline: 'none', fontSize: 13 }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                <input type="checkbox" id="homeDelivery" checked={isDelivery} onChange={(e) => setIsDelivery(e.target.checked)} style={{ cursor: 'pointer' }} />
                <label htmlFor="homeDelivery" style={{ fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer' }}>Require Home Delivery</label>
              </div>
              {isDelivery && (
                <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(59, 130, 246, 0.1)', borderRadius: 8, padding: '0 12px', border: '1px solid var(--accent-blue)' }}>
                  <span style={{ fontSize: 13, color: 'var(--accent-blue)', marginRight: 8 }}>Distance:</span>
                  <input type="number" placeholder="km" value={distanceKm} onChange={e=>setDistanceKm(e.target.value)} style={{ flex: 1, background: 'transparent', border: 'none', color: 'white', padding: '8px', outline: 'none', fontSize: 13 }} min="0" step="0.1" />
                  <span style={{ fontSize: 12, color: 'var(--accent-blue)' }}>km</span>
                </div>
              )}
            </div>
          </div>

          <div className="cart-items" style={{ margin: 0, padding: '0 4px', maxHeight: '250px' }}>
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: 40, padding: 20 }}>
                <ShoppingCart size={32} style={{ opacity: 0.5, marginBottom: 12 }} />
                <p>No items in cart</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500, fontSize: 13 }}>{item.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Rs. {item.price} x {item.qty}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ display: 'flex', gap: 2 }}>
                      <button onClick={() => updateQty(item.id, -1)} style={{ width: 22, height: 22, background: 'var(--bg-dark)', border: '1px solid var(--border-color)', color: 'white', borderRadius: 4, cursor: 'pointer' }}><Minus size={10} /></button>
                      <button onClick={() => updateQty(item.id, 1)} style={{ width: 22, height: 22, background: 'var(--bg-dark)', border: '1px solid var(--border-color)', color: 'white', borderRadius: 4, cursor: 'pointer' }}><Plus size={10} /></button>
                    </div>
                    <div style={{ fontWeight: 600, width: 50, textAlign: 'right', fontSize: 13 }}>
                      {item.price * item.qty}
                    </div>
                    <button onClick={() => removeFromCart(item.id)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-red)', cursor: 'pointer', padding: 4 }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Payment Methods */}
          <div style={{ marginTop: 'auto' }}>
            <h4 style={{ marginBottom: 8, fontSize: 13, color: 'var(--text-secondary)' }}>Payment Method</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              {['Cash', 'Credit Card', 'eSewa', 'Khalti', 'Fonepay', 'Bank Transfer'].map(method => (
                <button 
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  style={{
                    padding: '6px 12px', borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: 'pointer',
                    background: paymentMethod === method ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-dark)',
                    border: `1px solid ${paymentMethod === method ? 'var(--accent-green)' : 'var(--border-color)'}`,
                    color: paymentMethod === method ? 'var(--accent-green)' : 'var(--text-secondary)'
                  }}
                >
                  {method === 'Credit Card' ? <CreditCard size={12} style={{ display: 'inline', marginRight: 4 }} /> : null}
                  {method}
                </button>
              ))}
            </div>

            {/* Credit Card Mockup Gateway */}
            {paymentMethod === 'Credit Card' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: 'auto' }} 
                style={{ 
                  background: 'var(--bg-dark)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: 12, 
                  padding: 16, 
                  marginBottom: 16,
                  overflow: 'hidden'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Card Details</span>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <div style={{ width: 24, height: 16, background: '#ea001b', borderRadius: 4, opacity: 0.8 }}></div>
                    <div style={{ width: 24, height: 16, background: '#f79e1b', borderRadius: 4, opacity: 0.8, marginLeft: -12 }}></div>
                  </div>
                </div>
                <input 
                  type="text" 
                  placeholder="Card Number" 
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', padding: '10px', borderRadius: 8, fontSize: 13, marginBottom: 10, outline: 'none' }} 
                />
                <div style={{ display: 'flex', gap: 10 }}>
                  <input 
                    type="text" 
                    placeholder="MM/YY" 
                    defaultValue="12/28"
                    style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', padding: '10px', borderRadius: 8, fontSize: 13, outline: 'none' }} 
                  />
                  <input 
                    type="text" 
                    placeholder="CVV" 
                    defaultValue="123"
                    style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', padding: '10px', borderRadius: 8, fontSize: 13, outline: 'none' }} 
                  />
                </div>
              </motion.div>
            )}

            <div className="cart-totals">
              <div className="cart-total-row">
                <span>Subtotal</span>
                <span>Rs. {subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="cart-total-row" style={{ color: 'var(--accent-green)' }}>
                  <span>Offers Applied</span>
                  <span>- Rs. {discount.toFixed(2)}</span>
                </div>
              )}
              <div className="cart-total-row">
                <span>VAT (13%)</span>
                <span>Rs. {tax.toFixed(2)}</span>
              </div>
              {isDelivery && (
                <div className="cart-total-row">
                  <span>Delivery Fee</span>
                  <span>Rs. {deliveryFee.toFixed(2)}</span>
                </div>
              )}
              <div className="cart-total-row grand">
                <span>Total</span>
                <span>Rs. {grandTotal.toFixed(2)}</span>
              </div>
              
              <button onClick={handleCheckout} style={{ 
                width: '100%', padding: '14px', marginTop: '16px', 
                background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-blue))',
                border: 'none', borderRadius: '12px', color: 'white', fontWeight: 600, fontSize: 15,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
                opacity: cart.length === 0 ? 0.5 : 1
              }}>
                <Printer size={18} /> Checkout & Print Bill
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Billing;
