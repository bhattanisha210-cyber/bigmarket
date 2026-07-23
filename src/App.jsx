import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GlobalProvider } from './context/GlobalContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AICopilot from './components/AICopilot';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Staff from './pages/Staff';
import Billing from './pages/Billing';
import Delivery from './pages/Delivery';
import Feedback from './pages/Feedback';
import Admin from './pages/Admin';
import Settings from './pages/Settings';

function App() {
  return (
    <GlobalProvider>
      <Router>
        <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Header />
          <div className="page-container">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/delivery" element={<Delivery />} />
              <Route path="/staff" element={<Staff />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
          <AICopilot />
        </div>
        </div>
      </Router>
    </GlobalProvider>
  );
}

export default App;
