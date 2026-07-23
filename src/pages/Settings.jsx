import { Save, Building2, Receipt, BellRing } from 'lucide-react';
import { motion } from 'framer-motion';

const Settings = () => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <h2>Store Settings</h2>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Save size={18} /> Save Changes
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel" style={{ padding: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, borderBottom: '2px solid var(--border-color)', paddingBottom: 16 }}>
            <Building2 size={24} color="var(--accent-purple)" />
            <h3>Store Profile</h3>
          </div>
          
          <div className="form-group">
            <label className="form-label">Store Name</label>
            <input type="text" className="form-input" defaultValue="Bigmart Nepal" />
          </div>
          <div className="form-group">
            <label className="form-label">Store Address</label>
            <input type="text" className="form-input" defaultValue="Baneshwor, Kathmandu, Nepal" />
          </div>
          <div className="form-group">
            <label className="form-label">Contact Email</label>
            <input type="email" className="form-input" defaultValue="contact@bigmart.com.np" />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input type="text" className="form-input" defaultValue="+977 1-4123456" />
          </div>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-panel" style={{ padding: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, borderBottom: '2px solid var(--border-color)', paddingBottom: 16 }}>
              <Receipt size={24} color="var(--accent-blue)" />
              <h3>Billing Preferences</h3>
            </div>
            
            <div className="form-group">
              <label className="form-label">Default Currency</label>
              <select className="form-input">
                <option value="NPR">NPR (Rs.)</option>
                <option value="USD">USD ($)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">VAT Percentage (%)</label>
              <input type="number" className="form-input" defaultValue="13" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel" style={{ padding: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, borderBottom: '2px solid var(--border-color)', paddingBottom: 16 }}>
              <BellRing size={24} color="var(--accent-green)" />
              <h3>Notifications</h3>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontWeight: 600 }}>Low Stock Alerts</span>
              <input type="checkbox" defaultChecked style={{ width: 20, height: 20, accentColor: 'var(--accent-green)' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontWeight: 600 }}>New Delivery Orders</span>
              <input type="checkbox" defaultChecked style={{ width: 20, height: 20, accentColor: 'var(--accent-green)' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 600 }}>Daily Sales Summary (Email)</span>
              <input type="checkbox" style={{ width: 20, height: 20, accentColor: 'var(--accent-green)' }} />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
