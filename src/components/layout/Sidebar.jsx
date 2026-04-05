import { BarChart3, Receipt, TrendingUp, Lock, Key } from 'lucide-react';
import useStore from '../../store/useStore';

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { key: 'transactions', label: 'Transactions', icon: Receipt },
  { key: 'insights', label: 'Insights', icon: TrendingUp },
];

export default function Sidebar({ isOpen, onClose }) {
  const { activeView, setActiveView, role, setRole } = useStore();

  const handleNavClick = (view) => {
    setActiveView(view);
    onClose();
  };

  const toggleRole = () => {
    setRole(role === 'viewer' ? 'admin' : 'viewer');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="sidebar-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 40,
            display: 'none'
          }}
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div 
        className={`sidebar ${isOpen ? 'open' : ''}`}
        style={{
          position: isOpen ? 'fixed' : 'relative',
          zIndex: isOpen ? 50 : 'auto'
        }}
      >
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">F</div>
          <span className="sidebar-logo-text">FinancIQ</span>
        </div>

        {/* Nav */}
        <nav className="sidebar-nav">
          {navItems.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => handleNavClick(key)}
              className={`nav-item ${activeView === key ? 'active' : ''}`}
            >
              <Icon />
              {label}
            </button>
          ))}
        </nav>

        {/* Role Selector */}
        <div className="sidebar-bottom">
          <button 
            onClick={toggleRole}
            className="role-selector"
          >
            {role === 'viewer' ? <Lock size={16} /> : <Key size={16} />}
            <span className={`role-badge ${role}`}>
              {role === 'viewer' ? 'Viewer' : 'Admin'}
            </span>
          </button>
        </div>
      </div>
    </>
  );
}