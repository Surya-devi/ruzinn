import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star, Clock, ChevronLeft, ChevronRight, ArrowRight, MapPin } from 'lucide-react';
import { ACTIVITIES, CITIES, CATEGORIES } from '../data/activities';
import './HomePage.css';

const HERO_SLIDES = [
  { img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1400&q=80', city: 'Dubai', tagline: 'Where luxury meets wonder' },
  { img: 'https://images.unsplash.com/photo-1697543845243-fba9c96a7777?w=1400&q=80', city: 'Museum of the Future', tagline: 'Architecture beyond imagination' },
  { img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1400&q=80', city: 'Singapore', tagline: 'A city that never stops surprising' },
];

function ActivityCard({ activity, onNavigate }) {
  const [wished, setWished] = useState(false);
  return (
    <div className="act-card" onClick={() => onNavigate(activity.id)}>
      <div className="act-card__img">
        <img src={activity.img} alt={activity.title} loading="lazy" />
        <button className={`wish-btn ${wished ? 'wished' : ''}`} onClick={e => { e.stopPropagation(); setWished(v => !v); }}>
          <Heart size={15} fill={wished ? 'var(--primary)' : 'none'} color={wished ? 'var(--primary)' : 'white'} />
        </button>
        {activity.badge && <span className={`act-badge act-badge--${activity.badge.toLowerCase().replace(' ', '-')}`}>{activity.badge}</span>}
      </div>
      <div className="act-card__body">
        <h3 className="act-card__title">{activity.title}</h3>
        <div className="act-card__meta">
          <div className="act-rating">
            <Star size={12} fill="#F59E0B" color="#F59E0B" />
            <span>{activity.rating}</span>
            <span className="act-reviews">({activity.reviews})</span>
          </div>
          <div className="act-duration"><Clock size={12} /><span>{activity.duration}</span></div>
        </div>
        <div className="act-card__footer">
          <div>
            <span className="act-from">From</span>
            <span className="act-price"> ₹{activity.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
          <button className="book-btn" onClick={e => { e.stopPropagation(); onNavigate(activity.id); }}>Book Now</button>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [activeCat, setActiveCat] = useState(null);
  const trackRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  const scrollTrack = dir => {
    if (trackRef.current) trackRef.current.scrollBy({ left: dir * 270, behavior: 'smooth' });
  };

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__slides">
          {HERO_SLIDES.map((s, i) => (
            <div key={i} className={`hero__slide ${i === slide ? 'active' : ''}`} style={{ backgroundImage: `url(${s.img})` }} />
          ))}
          <div className="hero__overlay" />
          <div className="hero__text">
            <p className="hero__eyebrow">✈️ Discover the World</p>
            <h1 className="hero__title">{HERO_SLIDES[slide].city}</h1>
            <p className="hero__sub">{HERO_SLIDES[slide].tagline}</p>
          </div>
          <div className="hero__dots">
            {HERO_SLIDES.map((_, i) => (
              <button key={i} className={`hdot ${i === slide ? 'hdot--on' : ''}`} onClick={() => setSlide(i)} />
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="hero__cats">
          {CATEGORIES.map(c => (
            <button key={c.id} className={`cat-pill ${activeCat === c.id ? 'cat-pill--on' : ''}`} onClick={() => setActiveCat(activeCat === c.id ? null : c.id)}>
              <div className="cat-pill__img">
                <img src={c.img} alt={c.label} loading="lazy" />
              </div>
              <span className="cat-pill__label">{c.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Best Cities */}
      <section className="section cities-section">
        <div className="section__hdr">
          <h2 className="section__title">Best Cities to Visit</h2>
          <button className="see-all">See All <ArrowRight size={15} /></button>
        </div>
        <div className="cities-grid">
          {CITIES.map(city => (
            <div key={city.id} className="city-card" onClick={() => {}}>
              <div className="city-card__img">
                <img src={city.img} alt={city.name} loading="lazy" />
              </div>
              <div className="city-card__body">
                <h3>{city.name}</h3>
                <div className="city-card__foot">
                  <span className="city-country"><MapPin size={11} />{city.country}</span>
                  <span className="city-tours">{city.tours} tours</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Activities */}
      <section className="section">
        <div className="section__hdr">
          <h2 className="section__title">Top <span className="accent-text">Activities</span></h2>
          <div className="scroll-controls">
            <button className="scrl-btn" onClick={() => scrollTrack(-1)}><ChevronLeft size={18} /></button>
            <button className="scrl-btn" onClick={() => scrollTrack(1)}><ChevronRight size={18} /></button>
          </div>
        </div>
        <div className="acts-track" ref={trackRef}>
          {ACTIVITIES.map(a => <ActivityCard key={a.id} activity={a} onNavigate={id => navigate(`/activity/${id}`)} />)}
        </div>
      </section>

      {/* Promo */}
      <section className="section promo-section">
        <div className="promo-grid">
          <div className="promo-card promo-card--a">
            <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700&q=70" alt="" />
            <div className="promo-card__overlay" />
            <div className="promo-card__content">
              <span className="promo-icon">🎟️</span>
              <div><h3>Dubai Pass</h3><p>Access 40+ attractions</p></div>
              <span className="promo-badge">Save 40%</span>
            </div>
          </div>
          <div className="promo-card promo-card--b">
            <img src="https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=700&q=70" alt="" />
            <div className="promo-card__overlay" />
            <div className="promo-card__content">
              <span className="promo-icon">👥</span>
              <div><h3>Group Booking</h3><p>10+ people? Special rates</p></div>
              <span className="promo-badge promo-badge--teal">Save 20%</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
