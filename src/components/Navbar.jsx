import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_TABS = [
  { id: 'attractions', label: 'Attractions', icon: '🎡' },
  { id: 'hotel', label: 'Hotel', icon: '🏨' },
  { id: 'transfers', label: 'Transfers', icon: '🚌' },
  { id: 'visa', label: 'Visa', icon: '🛂' },
];

export default function Navbar({ cartCount = 0 }) {
  const [activeTab, setActiveTab] = useState('attractions');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <button className="navbar__logo" onClick={() => navigate('/')}>
          <div className="logo-box">R</div>
          <span className="logo-name">Ruzinn</span>
        </button>

        {/* Tabs */}
        <nav className="navbar__tabs">
          {NAV_TABS.map(t => (
            <button
              key={t.id}
              className={`ntab ${activeTab === t.id ? 'ntab--active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              <span>{t.icon}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </nav>

        {/* Search */}
        <div className="navbar__search">
          <Search size={15} className="ns-icon" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search Tours.."
          />
        </div>

        {/* Actions */}
        <div className="navbar__actions">
          <button className="na-btn" aria-label="Cart">
            <ShoppingBag size={19} />
            {cartCount > 0 && <span className="na-badge">{cartCount}</span>}
          </button>
          <button className="na-btn na-profile" aria-label="Profile">
            <User size={19} />
          </button>
        </div>

        <button className="nav-hamburger" onClick={() => setMobileOpen(v => !v)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile">
          {NAV_TABS.map(t => (
            <button
              key={t.id}
              className={`nm-tab ${activeTab === t.id ? 'nm-tab--active' : ''}`}
              onClick={() => { setActiveTab(t.id); setMobileOpen(false); }}
            >
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
          <div className="nm-search">
            <Search size={14} />
            <input placeholder="Search Tours.." />
          </div>
        </div>
      )}
    </header>
  );
}
