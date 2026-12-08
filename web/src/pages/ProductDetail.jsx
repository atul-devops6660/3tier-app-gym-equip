import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: 60 }}>
        <p className="text-muted">Loading...</p>
      </div>
    );
  }

  if (!product || product.error) {
    return (
      <div className="container" style={{ padding: 60, textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: 20 }}>
          Back to Equipment
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <Link
        to="/products"
        className="text-muted"
        style={{ fontSize: 14, marginBottom: 24, display: 'inline-block' }}
      >
        ← Back to Equipment
      </Link>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 48,
          marginTop: 16,
        }}
      >
        {/* Image */}
        <div
          style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius)',
            overflow: 'hidden',
            border: '1px solid var(--border)',
          }}
        >
          <img
            src={product.image_url}
            alt={product.name}
            style={{ width: '100%', height: 420, objectFit: 'cover' }}
            onError={(e) => {
              e.target.src =
                'https://placehold.co/600x400/1a1a1f/22c55e?text=FitGear';
            }}
          />
        </div>

        {/* Info */}
        <div>
          <span className="badge">{product.category_name}</span>
          <h1
            style={{
              fontSize: 32,
              fontWeight: 700,
              margin: '12px 0 16px',
              lineHeight: 1.2,
            }}
          >
            {product.name}
          </h1>
          <p
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: 'var(--accent)',
              marginBottom: 20,
            }}
          >
            ${Number(product.price).toFixed(2)}
          </p>
          <p
            className="text-muted"
            style={{ marginBottom: 28, lineHeight: 1.7 }}
          >
            {product.description}
          </p>

          <p style={{ marginBottom: 8, fontSize: 14 }}>
            Stock:{' '}
            <strong style={{ color: product.stock > 0 ? 'var(--accent)' : 'var(--danger)' }}>
              {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
            </strong>
          </p>

          <div
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'center',
              marginTop: 28,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                border: '1px solid var(--border)',
                borderRadius: 8,
              }}
            >
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                style={{ padding: '10px 14px', color: 'var(--text)' }}
              >
                −
              </button>
              <span style={{ padding: '0 12px', fontWeight: 600 }}>{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                style={{ padding: '10px 14px', color: 'var(--text)' }}
              >
                +
              </button>
            </div>

            <button
              className="btn btn-primary"
              disabled={product.stock < 1}
              onClick={() => addToCart(product, qty)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
