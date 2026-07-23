import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, Users, Settings as SettingsIcon, Receipt, Truck, MessageSquare, ShieldAlert, ShoppingCart } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="logo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, padding: '16px 20px', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ background: '#facc15', padding: 6, borderRadius: 8 }}>
            <ShoppingCart size={24} color="#166534" />
          </div>
          <span style={{ fontWeight: 900, fontSize: '1.2rem', color: '#166534', letterSpacing: '-0.5px' }}>EASYGROCER</span>
        </div>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', alignSelf: 'flex-end', marginRight: 10 }}>Supermarket</span>
      </div>
      
      <nav className="nav-menu">
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/billing" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Receipt size={20} />
          <span>Billing (POS)</span>
        </NavLink>
        <NavLink to="/inventory" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Package size={20} />
          <span>Inventory</span>
        </NavLink>
        <NavLink to="/delivery" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Truck size={20} />
          <span>Home Delivery</span>
        </NavLink>
        <NavLink to="/staff" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Users size={20} />
          <span>Staff Records</span>
        </NavLink>
        <NavLink to="/feedback" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <MessageSquare size={20} />
          <span>Feedback</span>
        </NavLink>
      </nav>
      
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ borderColor: 'rgba(239, 68, 68, 0.2)' }}>
          <ShieldAlert size={20} color="var(--accent-red)" />
          <span style={{ color: 'var(--accent-red)' }}>Admin Manager</span>
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <SettingsIcon size={20} />
          <span>Settings</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
