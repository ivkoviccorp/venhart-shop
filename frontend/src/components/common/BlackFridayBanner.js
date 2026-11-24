
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './BlackFridayBanner.css';

// Datumi prema vremenskoj zoni Srbije (CET)
const ANNOUNCEMENT = new Date('2026-11-24T00:00:00+01:00').getTime();
const SALE_START = new Date('2026-11-27T00:00:00+01:00').getTime();
const SALE_END = new Date('2026-11-29T00:00:00+01:00').getTime();

const BlackFridayBanner = () => {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Sakrij baner pre najave i nakon završetka akcije
  if (now < ANNOUNCEMENT || now >= SALE_END) {
    return null;
  }

  const isActive = now >= SALE_START;
  const targetDate = isActive ? SALE_END : SALE_START;

  const difference = Math.max(0, targetDate - now);

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  const formatNumber = (number) =>
    String(number).padStart(2, '0');

  const countdown = [
    { value: days, label: 'Dana' },
    { value: hours, label: 'Sati' },
    { value: minutes, label: 'Minuta' },
    { value: seconds, label: 'Sekundi' }
  ];

  return (
    <section
      className="venhart-bf-banner"
      aria-label="Black Friday akcija"
    >
      <div className="venhart-bf-shine" aria-hidden="true" />

      <div className="venhart-bf-content">

        <div className="venhart-bf-brand">
          VENHART CONCEPT STORE
        </div>

        <div className="venhart-bf-status">
          <span className="venhart-bf-dot" />
          {isActive ? 'AKCIJA JE U TOKU' : 'USKORO'}
          {' • '}27–28. NOVEMBAR
        </div>

        <h2 className="venhart-bf-title">
          BLACK FRIDAY
        </h2>

        <div className="venhart-bf-offer">
          <span className="venhart-bf-up-to">DO</span>
          <span className="venhart-bf-percent">40%</span>
          <span className="venhart-bf-discount">POPUSTA</span>
        </div>

        <p className="venhart-bf-description">
          Na mušku i žensku kolekciju
        </p>

        <div className="venhart-bf-countdown-title">
          {isActive
            ? 'Do kraja akcije ostalo je:'
            : 'Akcija počinje za:'}
        </div>

        <div
          className="venhart-bf-countdown"
          role="timer"
          aria-live="off"
        >
          {countdown.map((item) => (
            <div
              className="venhart-bf-time-box"
              key={item.label}
            >
              <span className="venhart-bf-time-value">
                {formatNumber(item.value)}
              </span>
              <span className="venhart-bf-time-label">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <Link to="/shop" className="venhart-bf-button">
          {isActive ? 'KUPUJ SADA' : 'ISTRAŽI KOLEKCIJU'}
          <span aria-hidden="true">→</span>
        </Link>

        <p className="venhart-bf-date">
          27. i 28. novembar 2026.
        </p>

      </div>
    </section>
  );
};

export default BlackFridayBanner;
