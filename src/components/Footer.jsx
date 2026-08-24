import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__logo"><div className="fl-icon">F</div><span>Fizizn</span></div>
          <p>Your gateway to unforgettable travel experiences across the world.</p>
        </div>
        <div className="footer__links">
          {[
            { h: 'Explore', items: ['Attractions', 'Hotels', 'Transfers', 'Visa Services'] },
            { h: 'Company', items: ['About Us', 'Blog', 'Careers', 'Press'] },
            { h: 'Support', items: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms'] },
          ].map(col => (
            <div key={col.h} className="footer__col">
              <h4>{col.h}</h4>
              <ul>{col.items.map(i => <li key={i}><a href="#">{i}</a></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="footer__bottom">
        <span>© 2025 Fizizn. All rights reserved.</span>
        <div className="footer__social">
          <a href="#">📸</a><a href="#">🐦</a><a href="#">👤</a>
        </div>
      </div>
    </footer>
  );
}
