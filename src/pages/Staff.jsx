import { motion } from 'framer-motion';
import { Mail, Phone, MoreVertical, Plus } from 'lucide-react';
import { staffData } from '../data/mockData';

const Staff = () => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2>Staff Records</h2>
        <button style={{ 
          display: 'flex', alignItems: 'center', gap: 8, 
          padding: '10px 16px', borderRadius: 8, 
          background: 'var(--accent-purple)', border: 'none', 
          color: 'white', cursor: 'pointer', fontWeight: 500
        }}>
          <Plus size={16} /> Add Employee
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
        {staffData.map((staff, idx) => (
          <motion.div 
            key={staff.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel"
            style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <div className="avatar" style={{ width: 48, height: 48, fontSize: 18 }}>
                  {staff.name.charAt(0)}
                </div>
                <div>
                  <h3 style={{ fontSize: 16, marginBottom: 4 }}>{staff.name}</h3>
                  <p style={{ fontSize: 13, color: 'var(--accent-blue)' }}>{staff.role}</p>
                </div>
              </div>
              <button style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                <MoreVertical size={20} />
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--text-secondary)' }}>
                <Mail size={16} /> {staff.email}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--text-secondary)' }}>
                <Phone size={16} /> +1 (555) 123-4567
              </div>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Employee ID: {staff.id}</span>
              <span style={{ fontSize: 12, padding: '4px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: 4 }}>
                Shift: {staff.shift}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Staff;
