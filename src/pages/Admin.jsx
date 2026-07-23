import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Users, TrendingUp, Download, ArrowRight, UserCheck, Shield, ChevronDown, ChevronUp, X, Phone, MapPin, Mail, DollarSign } from 'lucide-react';
import { useGlobalContext } from '../context/GlobalContext';

const Admin = () => {
  const { staff, salesHistory, updateStaffRole, addStaff, removeStaff } = useGlobalContext();
  const [reportFilter, setReportFilter] = useState('Today');
  const [expandedSaleId, setExpandedSaleId] = useState(null);
  const [expandedStaffId, setExpandedStaffId] = useState(null);
  const [isAddStaffModalOpen, setIsAddStaffModalOpen] = useState(false);
  const [isSettlementModalOpen, setIsSettlementModalOpen] = useState(false);
  const [newStaff, setNewStaff] = useState({
    name: '', role: 'Cashier', email: '', shift: 'Morning',
    salary: '', cit: '', insurance: '', phone: '', address: '', holidayLeave: ''
  });

  const handleAddStaffSubmit = (e) => {
    e.preventDefault();
    if (!newStaff.name || !newStaff.salary) {
      alert("Name and Base Salary are required.");
      return;
    }
    addStaff({
      ...newStaff,
      salary: Number(newStaff.salary),
      cit: Number(newStaff.cit) || 0,
      insurance: Number(newStaff.insurance) || 0,
      holidayLeave: Number(newStaff.holidayLeave) || 0,
    });
    setNewStaff({
      name: '', role: 'Cashier', email: '', shift: 'Morning',
      salary: '', cit: '', insurance: '', phone: '', address: '', holidayLeave: ''
    });
    setIsAddStaffModalOpen(false);
  };

  const getFilteredSales = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return salesHistory.filter(sale => {
      const saleDate = new Date(sale.date);
      saleDate.setHours(0, 0, 0, 0);
      const diffTime = Math.abs(today - saleDate);
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24)); 
      
      if (reportFilter === 'Today') return diffDays === 0;
      if (reportFilter === 'This Week') return diffDays <= 7;
      if (reportFilter === 'This Month') return diffDays <= 30;
      return true;
    });
  };

  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Transaction ID,Date,Time,Customer,Payment Method,Revenue (Rs.),Profit (Rs.)\n";
    
    salesHistory.forEach(sale => {
      const row = [
        sale.id,
        sale.date,
        sale.time,
        sale.customer,
        sale.paymentMethod,
        sale.revenue,
        sale.profit
      ].join(",");
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `easygrocer_sales_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Settlement Calculations
  const todaySales = salesHistory.filter(sale => {
    const today = new Date();
    const saleDate = new Date(sale.date);
    return today.toDateString() === saleDate.toDateString();
  });
  const todayCash = todaySales.filter(s => s.paymentMethod === 'Cash').reduce((sum, item) => sum + item.revenue, 0);
  const todayCard = todaySales.filter(s => s.paymentMethod !== 'Cash').reduce((sum, item) => sum + item.revenue, 0);
  const todayProfit = todaySales.reduce((sum, item) => sum + item.profit, 0);

  const filteredSales = getFilteredSales();
  const totalRevenue = filteredSales.reduce((sum, item) => sum + item.revenue, 0);
  const totalProfit = filteredSales.reduce((sum, item) => sum + item.profit, 0);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <ShieldAlert color="var(--accent-red)" size={28} />
            Admin Manager Dashboard
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>Highly restricted area for Store Owners & Top Managers.</p>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <button onClick={handleExportCSV} className="btn-primary" style={{ background: 'var(--bg-panel)', border: '2px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Download size={18} /> Export Full Report
          </button>
          <button onClick={() => setIsSettlementModalOpen(true)} className="btn-primary" style={{ background: 'linear-gradient(135deg, #ef4444, #f97316)', display: 'flex', alignItems: 'center', gap: 8 }}>
            End of Day Settlement <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="admin-layout">
        
        {/* Sales & Profit Report */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-panel" style={{ padding: 32, background: 'linear-gradient(180deg, var(--bg-panel) 0%, rgba(16, 185, 129, 0.05) 100%)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <TrendingUp size={24} color="var(--accent-green)" />
              <h3>Sales & Profit Report</h3>
            </div>
            <select 
              value={reportFilter} 
              onChange={(e) => setReportFilter(e.target.value)}
              style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-color)', color: 'white', padding: '6px 12px', borderRadius: 8, outline: 'none', cursor: 'pointer' }}
            >
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>
          
          <div style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
            <div style={{ flex: 1 }}>
              <div style={{ color: 'var(--text-secondary)', fontWeight: 600, marginBottom: 8 }}>Total Revenue</div>
              <div style={{ fontSize: 32, fontWeight: 800, fontFamily: 'Outfit, sans-serif', color: 'var(--accent-green)' }}>Rs. {totalRevenue.toLocaleString()}</div>
            </div>
            
            <div style={{ flex: 1 }}>
              <div style={{ color: 'var(--text-secondary)', fontWeight: 600, marginBottom: 8 }}>Net Profit</div>
              <div style={{ fontSize: 24, fontWeight: 800, fontFamily: 'Outfit, sans-serif' }}>Rs. {totalProfit.toLocaleString()}</div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 24 }}>
            <h4 style={{ marginBottom: 16, color: 'var(--text-secondary)', fontSize: 14 }}>Transaction History</h4>
            <div style={{ maxHeight: '350px', overflowY: 'auto', paddingRight: 8, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {filteredSales.map(sale => (
                <div key={sale.id} style={{ background: 'rgba(0,0,0,0.2)', padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }} onClick={() => setExpandedSaleId(expandedSaleId === sale.id ? null : sale.id)}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{sale.id} • {sale.customer}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 6 }}>
                        {sale.date} at {sale.time} • {sale.paymentMethod}
                        {sale.cardLast4 && ` (*${sale.cardLast4})`}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--accent-green)', fontSize: 15 }}>Rs. {sale.revenue.toLocaleString()}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>Profit: Rs. {sale.profit.toLocaleString()}</div>
                      </div>
                      {expandedSaleId === sale.id ? <ChevronUp size={16} color="var(--text-secondary)"/> : <ChevronDown size={16} color="var(--text-secondary)"/>}
                    </div>
                  </div>
                  
                  {expandedSaleId === sale.id && (
                    <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                      
                      <div style={{ marginBottom: 16, background: 'rgba(255,255,255,0.03)', padding: 12, borderRadius: 8 }}>
                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8, fontWeight: 600 }}>Customer Details:</div>
                        <div style={{ fontSize: 13, display: 'grid', gridTemplateColumns: '100px 1fr', gap: 4 }}>
                          <span style={{ color: 'var(--text-secondary)' }}>Name:</span> <span>{sale.customer}</span>
                          <span style={{ color: 'var(--text-secondary)' }}>Phone:</span> <span>{sale.customerPhone || 'N/A'}</span>
                          <span style={{ color: 'var(--text-secondary)' }}>Address:</span> <span>{sale.customerAddress || 'N/A'}</span>
                        </div>
                      </div>

                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8, fontWeight: 600 }}>Purchased Items:</div>
                      {sale.products && sale.products.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                          {sale.products.map((prod, idx) => (
                            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                              <span>{prod.qty}x {prod.name}</span>
                              <span style={{ color: 'var(--text-secondary)' }}>Rs. {prod.price * prod.qty}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontStyle: 'italic' }}>No product details recorded.</div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {filteredSales.length === 0 && (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 20 }}>No transactions found for this period.</div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Staff Roles & Permissions */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-panel" style={{ padding: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, borderBottom: '2px solid var(--border-color)', paddingBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Users size={24} color="var(--accent-purple)" />
              <h3>Role Management</h3>
            </div>
            <button onClick={() => setIsAddStaffModalOpen(true)} className="btn-primary" style={{ padding: '8px 16px', fontSize: 14 }}>Add New Staff</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {staff.map(staffMember => (
              <div key={staffMember.id} style={{ display: 'flex', flexDirection: 'column', background: 'var(--bg-dark)', border: '2px solid var(--border-color)', borderRadius: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer' }} onClick={() => setExpandedStaffId(expandedStaffId === staffMember.id ? null : staffMember.id)}>
                    <div className="avatar" style={{ width: 48, height: 48 }}>{staffMember.name.charAt(0)}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                        {staffMember.name} 
                        {expandedStaffId === staffMember.id ? <ChevronUp size={14} color="var(--text-secondary)"/> : <ChevronDown size={14} color="var(--text-secondary)"/>}
                      </div>
                      <div style={{ fontSize: 14, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                        {staffMember.role === 'Store Manager' ? <Shield size={14} color="var(--accent-red)" /> : <UserCheck size={14} />}
                        {staffMember.role} • {staffMember.shift}
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: 12 }}>
                    <select 
                      className="form-input" 
                      value={staffMember.role} 
                      onChange={(e) => updateStaffRole(staffMember.id, e.target.value)}
                      style={{ padding: '8px 12px', fontSize: 13, background: 'var(--bg-panel)' }}
                    >
                      <option>Store Manager</option>
                      <option>Cashier</option>
                      <option>Inventory Specialist</option>
                      <option>Customer Service</option>
                      <option>Delivery Driver</option>
                    </select>
                    <button onClick={() => removeStaff(staffMember.id)} style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-red)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 8, padding: '0 16px', fontWeight: 600, cursor: 'pointer' }}>
                      Revoke Access
                    </button>
                  </div>
                </div>

                {expandedStaffId === staffMember.id && (
                  <div style={{ padding: '0 16px 16px', borderTop: '1px dashed rgba(255,255,255,0.1)', marginTop: 8, paddingTop: 16 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                      
                      {/* Financials */}
                      <div style={{ background: 'rgba(255,255,255,0.02)', padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <DollarSign size={16} color="var(--accent-green)"/> Salary & Deductions
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--text-secondary)' }}>Base Salary:</span>
                            <span>Rs. {(staffMember.salary || 0).toLocaleString()}</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--accent-red)' }}>CIT Deduction:</span>
                            <span style={{ color: 'var(--accent-red)' }}>- Rs. {(staffMember.cit || 0).toLocaleString()}</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--accent-red)' }}>Insurance:</span>
                            <span style={{ color: 'var(--accent-red)' }}>- Rs. {(staffMember.insurance || 0).toLocaleString()}</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed var(--border-color)', marginTop: 8, paddingTop: 8, fontWeight: 700 }}>
                            <span>Net Salary:</span>
                            <span style={{ color: 'var(--accent-green)' }}>Rs. {((staffMember.salary || 0) - (staffMember.cit || 0) - (staffMember.insurance || 0)).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      {/* Personal Info */}
                      <div style={{ background: 'rgba(255,255,255,0.02)', padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <UserCheck size={16} color="var(--accent-purple)"/> Personal Profile
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Phone size={14} color="var(--text-secondary)" /> {staffMember.phone || 'N/A'}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Mail size={14} color="var(--text-secondary)" /> {staffMember.email || 'N/A'}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <MapPin size={14} color="var(--text-secondary)" /> {staffMember.address || 'N/A'}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                            <span style={{ padding: '4px 8px', background: 'rgba(168, 85, 247, 0.1)', color: 'var(--accent-purple)', borderRadius: 12, fontWeight: 600 }}>
                              {staffMember.holidayLeave || 0} Holiday Leaves Remaining
                            </span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Add Staff Modal */}
      {isAddStaffModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'var(--bg-panel)', padding: 32, borderRadius: 20, width: '600px', maxWidth: '90%', border: '1px solid var(--border-color)', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3>Register New Staff</h3>
              <button onClick={() => setIsAddStaffModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddStaffSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              
              <div>
                <h4 style={{ fontSize: 14, color: 'var(--accent-purple)', marginBottom: 12, borderBottom: '1px solid var(--border-color)', paddingBottom: 8 }}>Job Details</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--text-secondary)' }}>Full Name *</label>
                    <input type="text" className="form-input" style={{ width: '100%', padding: '10px' }} value={newStaff.name} onChange={e=>setNewStaff({...newStaff, name: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--text-secondary)' }}>Role</label>
                    <select className="form-input" style={{ width: '100%', padding: '10px' }} value={newStaff.role} onChange={e=>setNewStaff({...newStaff, role: e.target.value})}>
                      <option>Store Manager</option>
                      <option>Cashier</option>
                      <option>Inventory Specialist</option>
                      <option>Customer Service</option>
                      <option>Delivery Driver</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--text-secondary)' }}>Shift</label>
                    <select className="form-input" style={{ width: '100%', padding: '10px' }} value={newStaff.shift} onChange={e=>setNewStaff({...newStaff, shift: e.target.value})}>
                      <option>Morning</option>
                      <option>Evening</option>
                      <option>Night</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--text-secondary)' }}>Annual Leave (Days)</label>
                    <input type="number" className="form-input" style={{ width: '100%', padding: '10px' }} value={newStaff.holidayLeave} onChange={e=>setNewStaff({...newStaff, holidayLeave: e.target.value})} placeholder="e.g. 15" />
                  </div>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: 14, color: 'var(--accent-green)', marginBottom: 12, borderBottom: '1px solid var(--border-color)', paddingBottom: 8 }}>Financials (Monthly)</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--text-secondary)' }}>Base Salary (Rs.) *</label>
                    <input type="number" className="form-input" style={{ width: '100%', padding: '10px' }} value={newStaff.salary} onChange={e=>setNewStaff({...newStaff, salary: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--text-secondary)' }}>CIT Deduct (Rs.)</label>
                    <input type="number" className="form-input" style={{ width: '100%', padding: '10px' }} value={newStaff.cit} onChange={e=>setNewStaff({...newStaff, cit: e.target.value})} placeholder="Optional" />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--text-secondary)' }}>Insurance (Rs.)</label>
                    <input type="number" className="form-input" style={{ width: '100%', padding: '10px' }} value={newStaff.insurance} onChange={e=>setNewStaff({...newStaff, insurance: e.target.value})} placeholder="Optional" />
                  </div>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: 14, color: 'var(--accent-blue)', marginBottom: 12, borderBottom: '1px solid var(--border-color)', paddingBottom: 8 }}>Contact & Personal</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--text-secondary)' }}>Email</label>
                    <input type="email" className="form-input" style={{ width: '100%', padding: '10px' }} value={newStaff.email} onChange={e=>setNewStaff({...newStaff, email: e.target.value})} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--text-secondary)' }}>Phone</label>
                    <input type="text" className="form-input" style={{ width: '100%', padding: '10px' }} value={newStaff.phone} onChange={e=>setNewStaff({...newStaff, phone: e.target.value})} />
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--text-secondary)' }}>Address</label>
                    <input type="text" className="form-input" style={{ width: '100%', padding: '10px' }} value={newStaff.address} onChange={e=>setNewStaff({...newStaff, address: e.target.value})} />
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 16, marginTop: 16 }}>
                <button type="button" onClick={() => setIsAddStaffModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
                <button type="submit" className="btn-primary" style={{ padding: '12px 24px' }}>Register Employee</button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* End of Day Settlement Modal */}
      {isSettlementModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'var(--bg-panel)', padding: 32, borderRadius: 20, width: '450px', maxWidth: '90%', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3>End of Day Settlement</h3>
              <button onClick={() => setIsSettlementModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: 16, borderRadius: 12, border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Today's Date:</span>
                  <span style={{ fontWeight: 600 }}>{new Date().toLocaleDateString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Total Transactions:</span>
                  <span style={{ fontWeight: 600 }}>{todaySales.length}</span>
                </div>
                <hr style={{ border: 'none', borderTop: '1px dashed var(--border-color)', margin: '16px 0' }} />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 16 }}>
                  <span style={{ color: 'var(--accent-green)' }}>Cash in Drawer:</span>
                  <span style={{ fontWeight: 800, color: 'var(--accent-green)' }}>Rs. {todayCash.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
                  <span style={{ color: 'var(--accent-blue)' }}>Card & Digital:</span>
                  <span style={{ fontWeight: 600, color: 'var(--accent-blue)' }}>Rs. {todayCard.toLocaleString()}</span>
                </div>
                
                <hr style={{ border: 'none', borderTop: '1px dashed var(--border-color)', margin: '16px 0' }} />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18 }}>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Total Revenue:</span>
                  <span style={{ fontWeight: 800 }}>Rs. {(todayCash + todayCard).toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginTop: 8 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Net Profit:</span>
                  <span style={{ fontWeight: 600 }}>Rs. {todayProfit.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginTop: 24 }}>
              <button onClick={() => { window.print(); }} style={{ flex: 1, padding: '12px', background: 'transparent', border: '1px solid var(--border-color)', color: 'white', borderRadius: 12, fontWeight: 600, cursor: 'pointer' }}>
                Print Receipt
              </button>
              <button onClick={() => { setIsSettlementModalOpen(false); alert('Settlement recorded successfully!'); }} className="btn-primary" style={{ flex: 1, padding: '12px' }}>
                Confirm Settlement
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Admin;
