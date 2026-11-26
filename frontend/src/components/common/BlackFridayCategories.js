
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './BlackFridayCategories.css';

const ANNOUNCEMENT = new Date(
  '2026-11-24T00:00:00+01:00'
).getTime();

const SALE_START = new Date(
  '2026-11-27T00:00:00+01:00'
).getTime();

const SALE_END = new Date(
  '2026-11-29T00:00:00+01:00'
).getTime();

const categories = [
  {
    title: 'Muška odela',
    discount: 20,
    category: 'Muška odela'
  },
  {
    title: 'Farmerke',
    discount: 10,
    category: 'Muške farmerke'
  },
  {
    title: 'Ženske haljine i kompleti',
    discount: 20,
    category: 'Ženske haljine i kompleti'
  },
  {
    title: 'Muški i ženski sakoi',
    discount: 20,
    links: [
      { label: 'Muški', category: 'Muški sakoi' },
      { label: 'Ženski', category: 'Ženski sakoi' }
    ]
  },
  {
    title: 'Muške košulje',
    discount: 10,
    category: 'Muške košulje i natkošulje'
  },
  {
    title: 'Ženski triko kompleti',
    discount: 15,
    category: 'Ženski triko komplet'
  }
];

const categoryUrl = (category) =>
  `/shop?category=${encodeURIComponent(category)}`;

const BlackFridayCategories = () => {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (now < ANNOUNCEMENT || now >= SALE_END) {
    return null;
  }

  const isActive = now >= SALE_START;

  return (
    <section
      className="venhart-bfc-section"
      aria-label="Black Friday popusti po kategorijama"
    >
      <div className="venhart-bfc-container">

        <div className="venhart-bfc-header">
          <span className="venhart-bfc-eyebrow">
            EXCLUSIVE BLACK FRIDAY
          </span>

          <h2>Izdvajamo iz Black Friday ponude</h2>

          <p>
            {isActive
              ? 'Posebni popusti na odabrane artikle'
              : 'Pogledajte popuste koji vas očekuju'}
          </p>
        </div>

        <div className="venhart-bfc-grid">
          {categories.map((item) => (
            item.links ? (
              <div
                className="venhart-bfc-card"
                key={item.title}
              >
                <span className="venhart-bfc-percent">
                  −{item.discount}%
                </span>

                <h3>{item.title}</h3>

                <div className="venhart-bfc-split">
                  {item.links.map((link) => (
                    <Link
                      key={link.category}
                      to={categoryUrl(link.category)}
                      aria-label={`Pogledaj: ${link.category}`}
                    >
                      {link.label} →
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.title}
                to={categoryUrl(item.category)}
                className="venhart-bfc-card"
              >
                <span className="venhart-bfc-percent">
                  −{item.discount}%
                </span>

                <h3>{item.title}</h3>

                <span className="venhart-bfc-link">
                  Pogledaj kolekciju →
                </span>
              </Link>
            )
          ))}
        </div>

        <div className="venhart-bfc-footer">
          <span />
          <p>27–28. NOVEMBAR · SAMO DVA DANA</p>
          <span />
        </div>

      </div>
    </section>
  );
};

export default BlackFridayCategories;
