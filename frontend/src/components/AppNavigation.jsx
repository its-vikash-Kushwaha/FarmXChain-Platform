import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo';

const destinations = {
  FARMER: [['Dashboard', '/dashboard'], ['Marketplace', '/marketplace'], ['Farm profile', '/farmer-profile'], ['Crops', '/crop-management'], ['Orders', '/orders']],
  ADMIN: [['Dashboard', '/admin-dashboard'], ['Marketplace', '/marketplace'], ['Users', '/user-management'], ['Verification', '/farmer-verification'], ['Statistics', '/statistics'], ['Transactions', '/admin/orders'], ['Farmers', '/farmer-list']],
  DISTRIBUTOR: [['Dashboard', '/dashboard'], ['Shipments', '/distributor-dashboard'], ['Earnings', '/earnings'], ['Farmers', '/farmer-list'], ['Profile', '/profile']],
  RETAILER: [['Dashboard', '/dashboard'], ['Marketplace', '/marketplace'], ['Farmers', '/farmer-list'], ['Orders', '/orders'], ['Profile', '/profile']],
  CONSUMER: [['Dashboard', '/dashboard'], ['Marketplace', '/marketplace'], ['Farmers', '/farmer-list'], ['Orders', '/orders'], ['Profile', '/profile']]
};

const AppNavigation = ({ user, onLogout }) => {
  const [open, setOpen] = useState(false);
  const links = destinations[user?.role] || [];
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <NavLink to={user?.role === 'ADMIN' ? '/admin-dashboard' : '/dashboard'} className="brand-link" onClick={() => setOpen(false)}>
          <Logo className="brand-logo" /><span>FarmXChain</span><span>FarmXChain</span>
        </NavLink>
        <nav className={`app-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>{label}</NavLink>
          ))}
          <button className="mobile-logout" onClick={onLogout}>Sign out</button>
        </nav>
        <div className="account-area">
          <div className="account-avatar" aria-hidden="true">{(user?.name || 'U').charAt(0).toUpperCase()}</div>
          <div className="account-details"><strong>{user?.name}</strong><span>{user?.role}</span></div>
          <button className="signout-button" onClick={onLogout}>Sign out</button>
        </div>
        <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
};

export default AppNavigation;
