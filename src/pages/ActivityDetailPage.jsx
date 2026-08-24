import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Clock, ChevronDown, ChevronUp, CheckCircle, XCircle, FileText, ArrowLeft, Heart, Share2 } from 'lucide-react';
import { ACTIVITIES } from '../data/activities';
import './ActivityDetailPage.css';

function AccordionSection({ title, icon, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`accordion ${open ? 'accordion--open' : ''}`}>
      <button className="accordion__hdr" onClick={() => setOpen(v => !v)}>
        <span className="accordion__title">{icon && <span>{icon}</span>}{title}</span>
        {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      {open && <div className="accordion__body">{children}</div>}
    </div>
  );
}

export default function ActivityDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const activity = ACTIVITIES.find(a => a.id === Number(id)) || ACTIVITIES[0];

  const [mainImg, setMainImg] = useState(0);
  const [wished, setWished] = useState(false);
  const [showBooking, setShowBooking] = useState(false);

  return (
    <div className="detail-page">
      <div className="detail-page__inner">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button className="back-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} /> Back
          </button>
          <span className="bc-sep">/</span>
          <span className="bc-item">{activity.category}</span>
          <span className="bc-sep">/</span>
          <span className="bc-item bc-item--current">{activity.title}</span>
        </div>

        {/* Page title */}
        <div className="detail-top">
          <div>
            <h1 className="detail-title">{activity.title}</h1>
            <div className="detail-meta">
              <div className="detail-rating">
                <Star size={16} fill="#F59E0B" color="#F59E0B" />
                <span className="dr-val">{activity.rating}</span>
                <span className="dr-count">({activity.reviews} Reviews)</span>
              </div>
              <div className="detail-duration">
                <Clock size={14} />
                <span>{activity.duration}</span>
              </div>
              {activity.badge && <span className={`det-badge det-badge--${activity.badge.toLowerCase().replace(' ', '-')}`}>{activity.badge}</span>}
            </div>
          </div>
          <div className="detail-actions">
            <button className={`icon-action-btn ${wished ? 'wished' : ''}`} onClick={() => setWished(v => !v)}>
              <Heart size={18} fill={wished ? 'var(--primary)' : 'none'} color={wished ? 'var(--primary)' : 'var(--text-light)'} />
            </button>
            <button className="icon-action-btn">
              <Share2 size={18} color="var(--text-light)" />
            </button>
          </div>
        </div>

        {/* Two-col layout */}
        <div className="detail-layout">
          {/* LEFT */}
          <div className="detail-left">
            {/* Gallery */}
            <div className="gallery">
              <div className="gallery__main">
                <img src={activity.gallery[mainImg]} alt={activity.title} />
              </div>
              <div className="gallery__thumbs">
                {activity.gallery.map((img, i) => (
                  <button key={i} className={`gallery__thumb ${i === mainImg ? 'gallery__thumb--active' : ''}`} onClick={() => setMainImg(i)}>
                    <img src={img} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>

            {/* Accordion Sections */}
            <AccordionSection title="Inclusion" icon="✅" defaultOpen>
              <ul className="info-list info-list--green">
                {activity.inclusion.map((item, i) => (
                  <li key={i}><CheckCircle size={15} color="var(--green)" /><span>{item}</span></li>
                ))}
              </ul>
            </AccordionSection>

            <AccordionSection title="Exclusion" icon="❌">
              <ul className="info-list info-list--red">
                {activity.exclusion.map((item, i) => (
                  <li key={i}><XCircle size={15} color="#EF4444" /><span>{item}</span></li>
                ))}
              </ul>
            </AccordionSection>

            <AccordionSection title="Terms & Conditions" icon="📋">
              <ul className="info-list">
                {activity.tnc.map((item, i) => (
                  <li key={i}><FileText size={14} color="var(--gray-4)" /><span>{item}</span></li>
                ))}
              </ul>
            </AccordionSection>
          </div>

          {/* RIGHT */}
          <div className="detail-right">
            {/* Overview */}
            <div className="detail-card overview-card">
              <h2 className="detail-card__title">Overview</h2>
              <ul className="overview-list">
                {activity.overview.map((item, i) => (
                  <li key={i}><span className="ov-dot" />{item}</li>
                ))}
              </ul>
            </div>

            {/* Location */}
            <div className="detail-card location-card">
              <h2 className="detail-card__title">Location</h2>
              <div className="location-info">
                <MapPin size={16} className="loc-icon" />
                <div>
                  <p className="loc-name">{activity.locationName}</p>
                  <p className="loc-addr">{activity.locationAddress}</p>
                </div>
              </div>
            </div>

            {/* Pricing sticky card */}
            <div className="pricing-card">
              {!showBooking ? (
                <>
                  <div className="pricing-card__top">
                    <span className="price-from-label">From:</span>
                    <div className="price-display">
                      <span className="price-currency">INR</span>
                      <span className="price-amount">{activity.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <p className="price-note">Per person • Inclusive of taxes</p>
                  </div>
                  <button className="check-avail-btn" onClick={() => setShowBooking(true)}>
                    Check Availability
                  </button>
                </>
              ) : (
                <BookingForm activity={activity} navigate={navigate} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingForm({ activity, navigate }) {
  const [quantities, setQuantities] = useState(
    Object.fromEntries(activity.ticketTypes.map(t => [t.id, t.id === 'adult' ? 1 : 0]))
  );

  const total = activity.ticketTypes.reduce((sum, t) => sum + t.price * (quantities[t.id] || 0), 0);

  const change = (id, delta) => {
    setQuantities(prev => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      // At least 1 adult
      if (id === 'adult' && next < 1) return prev;
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="booking-form">
      <h3 className="bf-title">Select Tickets</h3>
      <div className="bf-tickets">
        {activity.ticketTypes.map(t => (
          <div key={t.id} className="bf-ticket-row">
             <div>
              <p className="bf-ticket-label">{t.label}</p>
              <p className="bf-ticket-price">AED {t.price.toLocaleString()}{t.price === 0 ? ' (Free)' : ''}</p>
            </div>
            <div>
              <p className="bf-ticket-label">{t.label}</p>
              <p className="bf-ticket-price">AED {t.price.toLocaleString()}{t.price === 0 ? ' (Free)' : ''}</p>
            </div>
            <div className="bf-qty">
              <button className="qty-btn" onClick={() => change(t.id, -1)}>−</button>
              <span className="qty-val">{quantities[t.id] || 0}</span>
              <button className="qty-btn" onClick={() => change(t.id, 1)}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div className="bf-total">
        <span>Total <span style={{ fontSize: 11, color: 'var(--gray-4)', fontWeight: 400 }}>inclusive of taxes</span></span>
        <span className="bf-total-val">AED {total.toLocaleString()}</span>
      </div>

      <button
        className="checkout-btn"
        disabled={total === 0}
        onClick={() => navigate('/checkout', { state: { activity, quantities, total } })}
      >
        Proceed to Checkout
      </button>
    </div>
  );
}
