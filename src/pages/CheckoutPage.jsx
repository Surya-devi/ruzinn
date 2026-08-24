import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, CheckCircle, ChevronDown, CreditCard, Smartphone, Building2, AlertCircle } from 'lucide-react';
import { ACTIVITIES } from '../data/activities';
import './CheckoutPage.css';

const COUNTRIES = [
  { code: 'AE', flag: '🇦🇪', dial: '+971' },
  { code: 'IN', flag: '🇮🇳', dial: '+91' },
  { code: 'US', flag: '🇺🇸', dial: '+1' },
  { code: 'GB', flag: '🇬🇧', dial: '+44' },
  { code: 'SA', flag: '🇸🇦', dial: '+966' },
  { code: 'SG', flag: '🇸🇬', dial: '+65' },
];

export default function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const stateData = location.state;

  // Fallback to first activity if navigated directly
  const activity = stateData?.activity || ACTIVITIES[0];
  const quantities = stateData?.quantities || { adult: 1 };
  const total = stateData?.total || activity.ticketTypes[0].price;

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    dialCode: '+971', phone: '',
    nationality: 'AE',
  });
  const [payMethod, setPayMethod] = useState('card');
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedDial, setSelectedDial] = useState(COUNTRIES[0]);
  const [dialOpen, setDialOpen] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim()) e.lastName = 'Required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (!form.phone.trim() || form.phone.length < 7) e.phone = 'Valid phone required';
    if (payMethod === 'card') {
      if (card.number.replace(/\s/g, '').length < 16) e.cardNumber = 'Enter 16-digit card number';
      if (!card.name.trim()) e.cardName = 'Required';
      if (!card.expiry.match(/^\d{2}\/\d{2}$/)) e.expiry = 'Format: MM/YY';
      if (card.cvv.length < 3) e.cvv = 'Required';
    }
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1800);
  };

  const formatCardNum = v => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = v => { const d = v.replace(/\D/g, '').slice(0, 4); return d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d; };

  const ticketLines = activity.ticketTypes.filter(t => (quantities[t.id] || 0) > 0);

  if (submitted) {
    return (
      <div className="checkout-success">
        <div className="cs-card">
          <div className="cs-icon"><CheckCircle size={52} color="var(--green)" /></div>
          <h1>Booking Confirmed!</h1>
          <p>Your booking for <strong>{activity.title}</strong> has been confirmed. A confirmation email has been sent to <strong>{form.email}</strong>.</p>
          <div className="cs-ref">
            <span>Booking Reference</span>
            <span className="cs-ref-num">FZ-{Math.random().toString(36).slice(2, 8).toUpperCase()}</span>
          </div>
          <div className="cs-total">
            <span>Total Paid</span>
            <span>AED {total.toLocaleString()}</span>
          </div>
          <div>
          <button className="cs-download-btn">Donwload</button>
          </div>
          <button className="cs-home-btn" onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-page__inner">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button className="back-btn" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Back</button>
          <span className="bc-sep">/</span>
          <span className="bc-item">Checkout</span>
        </div>

        <h1 className="checkout-title">Complete Your Booking</h1>

        <div className="checkout-layout">
          {/* LEFT: Forms */}
          <div className="checkout-left">

            {/* Traveller Details */}
            <div className="co-section">
              <div className="co-section__hdr">
                <span className="co-step">1</span>
                <h2>Traveller Details</h2>
              </div>
              <div className="co-fields">
                <div className="field-row">
                  <div className={`field-group ${errors.firstName ? 'field-group--err' : ''}`}>
                    <label>First Name <span className="req">*</span></label>
                    <input
                      type="text" placeholder="e.g. John"
                      value={form.firstName}
                      onChange={e => { setForm(f => ({ ...f, firstName: e.target.value })); setErrors(er => ({ ...er, firstName: '' })); }}
                    />
                    {errors.firstName && <span className="err-msg"><AlertCircle size={12} />{errors.firstName}</span>}
                  </div>
                  <div className={`field-group ${errors.lastName ? 'field-group--err' : ''}`}>
                    <label>Last Name <span className="req">*</span></label>
                    <input
                      type="text" placeholder="e.g. Smith"
                      value={form.lastName}
                      onChange={e => { setForm(f => ({ ...f, lastName: e.target.value })); setErrors(er => ({ ...er, lastName: '' })); }}
                    />
                    {errors.lastName && <span className="err-msg"><AlertCircle size={12} />{errors.lastName}</span>}
                  </div>
                </div>

                <div className={`field-group ${errors.email ? 'field-group--err' : ''}`}>
                  <label>Email Address <span className="req">*</span></label>
                  <input
                    type="email" placeholder="you@email.com"
                    value={form.email}
                    onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: '' })); }}
                  />
                  {errors.email && <span className="err-msg"><AlertCircle size={12} />{errors.email}</span>}
                </div>

                <div className={`field-group ${errors.phone ? 'field-group--err' : ''}`}>
                  <label>Phone Number <span className="req">*</span></label>
                  <div className="phone-input">
                    <button className="dial-selector" type="button" onClick={() => setDialOpen(v => !v)}>
                      <span>{selectedDial.flag}</span>
                      <span>{selectedDial.dial}</span>
                      <ChevronDown size={13} />
                    </button>
                    {dialOpen && (
                      <div className="dial-dropdown">
                        {COUNTRIES.map(c => (
                          <button key={c.code} className="dial-option" onClick={() => { setSelectedDial(c); setDialOpen(false); }}>
                            <span>{c.flag}</span><span>{c.dial}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    <input
                      type="tel" placeholder="50 123 4567"
                      value={form.phone}
                      onChange={e => { setForm(f => ({ ...f, phone: e.target.value })); setErrors(er => ({ ...er, phone: '' })); }}
                    />
                  </div>
                  {errors.phone && <span className="err-msg"><AlertCircle size={12} />{errors.phone}</span>}
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="co-section">
              <div className="co-section__hdr">
                <span className="co-step">2</span>
                <h2>Payment Method</h2>
              </div>

              <div className="pay-tabs">
                {[
                  { id: 'card', label: 'Credit / Debit Card', icon: <CreditCard size={18} /> },
                  { id: 'upi', label: 'UPI / Wallet', icon: <Smartphone size={18} /> },
                  { id: 'bank', label: 'Net Banking', icon: <Building2 size={18} /> },
                ].map(p => (
                  <button key={p.id} className={`pay-tab ${payMethod === p.id ? 'pay-tab--active' : ''}`} onClick={() => setPayMethod(p.id)}>
                    {p.icon}{p.label}
                  </button>
                ))}
              </div>

              {payMethod === 'card' && (
                <div className="card-form">
                  <div className={`field-group ${errors.cardNumber ? 'field-group--err' : ''}`}>
                    <label>Card Number</label>
                    <input
                      type="text" placeholder="1234 5678 9012 3456"
                      value={card.number}
                      onChange={e => { setCard(c => ({ ...c, number: formatCardNum(e.target.value) })); setErrors(er => ({ ...er, cardNumber: '' })); }}
                      maxLength={19}
                    />
                    {errors.cardNumber && <span className="err-msg"><AlertCircle size={12} />{errors.cardNumber}</span>}
                  </div>
                  <div className={`field-group ${errors.cardName ? 'field-group--err' : ''}`}>
                    <label>Name on Card</label>
                    <input
                      type="text" placeholder="John Smith"
                      value={card.name}
                      onChange={e => { setCard(c => ({ ...c, name: e.target.value })); setErrors(er => ({ ...er, cardName: '' })); }}
                    />
                    {errors.cardName && <span className="err-msg"><AlertCircle size={12} />{errors.cardName}</span>}
                  </div>
                  <div className="field-row">
                    <div className={`field-group ${errors.expiry ? 'field-group--err' : ''}`}>
                      <label>Expiry Date</label>
                      <input
                        type="text" placeholder="MM/YY"
                        value={card.expiry}
                        onChange={e => { setCard(c => ({ ...c, expiry: formatExpiry(e.target.value) })); setErrors(er => ({ ...er, expiry: '' })); }}
                        maxLength={5}
                      />
                      {errors.expiry && <span className="err-msg"><AlertCircle size={12} />{errors.expiry}</span>}
                    </div>
                    <div className={`field-group ${errors.cvv ? 'field-group--err' : ''}`}>
                      <label>CVV</label>
                      <input
                        type="password" placeholder="•••"
                        value={card.cvv}
                        onChange={e => { setCard(c => ({ ...c, cvv: e.target.value.slice(0, 4) })); setErrors(er => ({ ...er, cvv: '' })); }}
                        maxLength={4}
                      />
                      {errors.cvv && <span className="err-msg"><AlertCircle size={12} />{errors.cvv}</span>}
                    </div>
                  </div>
                </div>
              )}

              {payMethod === 'upi' && (
                <div className="alt-pay">
                  <div className="field-group">
                    <label>UPI ID</label>
                    <input type="text" placeholder="yourname@upi" />
                  </div>
                  <div className="wallet-options">
                    {['GPay', 'PhonePe', 'Paytm', 'Amazon Pay'].map(w => (
                      <button key={w} className="wallet-btn">{w}</button>
                    ))}
                  </div>
                </div>
              )}

              {payMethod === 'bank' && (
                <div className="alt-pay">
                  <div className="field-group">
                    <label>Select Bank</label>
                    <select>
                      <option>State Bank of India</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Emirates NBD</option>
                      <option>First Abu Dhabi Bank</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div className="ssl-note">
              <Shield size={14} color="var(--green)" />
              <span>Your payment is secured with 256-bit SSL encryption</span>
            </div>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="checkout-right">
            <div className="order-summary">
              <h2 className="os-title">Order Summary</h2>

              <div className="os-activity">
                <img src={activity.img} alt={activity.title} />
                <div>
                  <h3 className="os-act-name">{activity.title}</h3>
                  <p className="os-act-loc">📍 {activity.location}</p>
                </div>
              </div>

              <div className="os-divider" />

              <div className="os-tickets">
                {ticketLines.map(t => (
                  <div key={t.id} className="os-ticket-row">
                    <span>{t.label.split('(')[0].trim()}</span>
                    <span>{quantities[t.id]} × AED {t.price.toLocaleString()}</span>
                    <span className="os-subtotal">AED {(t.price * quantities[t.id]).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="os-divider" />

              <div className="os-total-row">
                <span>Total <span className="os-tax-note">inclusive of taxes</span></span>
                <span className="os-total-val">AED {total.toLocaleString()}</span>
              </div>

              <button className="pay-now-btn" onClick={handleSubmit} disabled={loading}>
                {loading ? (
                  <span className="spinner-wrap"><span className="spinner" /> Processing...</span>
                ) : (
                  `Pay AED ${total.toLocaleString()}`
                )}
              </button>

              <p className="os-refund-note">
                <CheckCircle size={13} color="var(--green)" />
                Free cancellation available for most bookings
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
