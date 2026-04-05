import { useState, useEffect } from 'react';
import { Menu, Sun, Bell, User } from 'lucide-react';
import useStore from '../../store/useStore';

const titles = {
  dashboard: 'Dashboard',
  transactions: 'Transactions',
  insights: 'Insights'
};

export default function Topbar({ onMenuClick }) {
  const { activeView } = useStore();

  return (
    <div className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button onClick={onMenuClick} className="icon-btn" style={{ display: 'none' }}>
          <Menu size={18} />
        </button>
        <h1 className="topbar-title">{titles[activeView]}</h1>
      </div>

      <div className="topbar-actions">
        <button className="icon-btn">
          <Sun size={18} />
        </button>
        <button className="icon-btn">
          <Bell size={18} />
        </button>
        <div style={{
          width: '34px',
          height: '34px',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <User size={16} color="white" />
        </div>
      </div>
    </div>
  );
}