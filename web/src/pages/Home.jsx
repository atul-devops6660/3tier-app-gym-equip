import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then((data) => {
        setProducts(data.slice(0, 6));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      {/* Hero */}
      <section
        style={{
          background:
            'linear-gradient(135deg, #0f0f11 0%, #1a1a1f 50%, #0f2a1a 100%)',
          padding: '80px 0 100px',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <h1
            style={{
              fontSize: 'clamp(32px, 6vw, 56px)',
              fontWeight: 800,
              letterSpacing: '-1.5px',
              marginBottom: 16,
              lineHeight: 1.15,
            }}
          >
            Build Your Strongest
            <br />
            <span style={{ color: 'var(--accent)' }}>Version</span>
          </h1>
          <p
            className="text-muted"
            style={{
              fontSize: 18,
              maxWidth: 520,
              margin: '0 auto 32px',
            }}
          >
            Premium gym equipment for home and commercial gyms.
            Quality gear that lasts.
          </p>
          <Link to="/products" className="btn btn-primary">
            Shop Equipment →
          </Link>
        </div>
      </section>

      {/* Featured */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 32,
            }}
          >
            <h2 style={{ fontSize: 28, fontWeight: 700 }}>Featured Equipment</h2>
            <Link to="/products" className="text-muted" style={{ fontWeight: 500 }}>
              View all →
            </Link>
          </div>

          {loading ? (
            <p className="text-muted">Loading products...</p>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 24,
              }}
            >
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories highlight */}
      <section
        style={{
          padding: '60px 0',
          background: 'var(--bg-card)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>
            Shop by Category
          </h2>
          <p className="text-muted" style={{ marginBottom: 32 }}>
            Strength • Cardio • Accessories • Yoga • Home Gym
          </p>
          <Link to="/products" className="btn btn-outline">
            Browse All Categories
          </Link>
        </div>
      </section>
    </>
  );
}
