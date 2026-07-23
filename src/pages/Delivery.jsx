import { motion } from 'framer-motion';
import { MapPin, Phone, User, CheckCircle2, Clock, Truck as TruckIcon, Receipt, Banknote, DollarSign } from 'lucide-react';
import { useGlobalContext } from '../context/GlobalContext';

const Delivery = () => {
  const { deliveryOrders } = useGlobalContext();
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2>Home Delivery Management</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
        {deliveryOrders.map((order, idx) => {
          let statusColor = 'var(--text-secondary)';
          let StatusIcon = Clock;
          if (order.status === 'On the Way') {
            statusColor = 'var(--accent-blue)';
            StatusIcon = TruckIcon;
          } else if (order.status === 'Delivered') {
            statusColor = 'var(--accent-green)';
            StatusIcon = CheckCircle2;
          }

          return (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel"
              style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16, borderTop: `4px solid ${statusColor}` }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>Order {order.id}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: statusColor, fontWeight: 500, padding: '4px 10px', background: 'rgba(255,255,255,0.05)', borderRadius: 20 }}>
                  <StatusIcon size={14} /> {order.status}
                </span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={16} color="var(--accent-purple)" />
                  </div>
                  <span style={{ fontWeight: 500 }}>{order.customerName}</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={16} color="var(--accent-red)" />
                  </div>
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{order.address}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Phone size={16} color="var(--accent-green)" />
                  </div>
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{order.phone}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Clock size={16} color="var(--accent-blue)" />
                  </div>
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{order.deliveryTime || 'N/A'}</span>
                </div>
              </div>

              <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)' }}>
                  <span>Subtotal:</span>
                  <span>Rs. {order.total - (order.deliveryFee || 0) - (order.tip || 0)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><TruckIcon size={12}/> Delivery Fee:</span>
                  <span>Rs. {order.deliveryFee || 0}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Banknote size={12}/> Tip:</span>
                  <span>Rs. {order.tip || 0}</span>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, paddingTop: 8, borderTop: '1px dashed rgba(255,255,255,0.1)' }}>
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Total Amount:</span>
                  <span style={{ fontSize: 18, fontWeight: 'bold' }}>Rs. {order.total}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Delivery;
