import { useState } from 'react';
import { Search, Bell, AlertTriangle, DollarSign, Star, Truck } from 'lucide-react';
import { useGlobalContext } from '../context/GlobalContext';

const Header = () => {
  const { notifications } = useGlobalContext();
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const getNotifIcon = (type) => {
    switch (type) {
      case 'alert': return <AlertTriangle size={16} color="var(--accent-red)" />;
      case 'sale': return <DollarSign size={16} color="var(--accent-green)" />;
      case 'review': return <Star size={16} color="var(--accent-purple)" />;
      case 'delivery': return <Truck size={16} color="var(--accent-blue)" />;
      default: return <Bell size={16} />;
    }
  };
  return (
    <header className="header">
      <div className="search-bar">
        <Search size={18} color="var(--text-secondary)" />
        <input type="text" placeholder="Search inventory, staff, etc..." />
      </div>
      
      <div className="user-profile" style={{ position: 'relative' }}>
        <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setIsNotifOpen(!isNotifOpen)}>
          <Bell size={20} color="var(--text-secondary)" />
          {notifications.length > 0 && (
            <div style={{
              position: 'absolute',
              top: -4,
              right: -4,
              width: 16,
              height: 16,
              backgroundColor: 'var(--accent-red)',
              borderRadius: '50%',
              border: '2px solid var(--bg-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 10,
              color: 'white',
              fontWeight: 'bold'
            }}>
              {notifications.length > 9 ? '9+' : notifications.length}
            </div>
          )}
        </div>

        {isNotifOpen && (
          <div style={{
            position: 'absolute',
            top: 48,
            right: 120, // Position relative to bell
            width: 320,
            background: 'var(--bg-panel)',
            border: '1px solid var(--border-color)',
            borderRadius: 12,
            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
            zIndex: 100,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-color)', fontWeight: 600, fontSize: 14 }}>
              Notifications
            </div>
            <div style={{ maxHeight: 350, overflowY: 'auto' }}>
              {notifications.length > 0 ? notifications.map(notif => (
                <div key={notif.id} style={{ display: 'flex', gap: 12, padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', alignItems: 'flex-start' }}>
                  <div style={{ padding: 8, background: 'rgba(255,255,255,0.05)', borderRadius: 8 }}>
                    {getNotifIcon(notif.type)}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{notif.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{notif.message}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-secondary)', marginTop: 4 }}>{notif.time}</div>
                  </div>
                </div>
              )) : (
                <div style={{ padding: 20, textAlign: 'center', color: 'var(--text-secondary)', fontSize: 13 }}>No new notifications</div>
              )}
            </div>
          </div>
        )}
        <div className="avatar">A</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Admin User</span>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Store Manager</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
