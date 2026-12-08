import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <Link to={`/products/${product.id}`}>
        <div
          style={{
            height: 220,
            background: '#111',
            overflow: 'hidden',
          }}
        >
          <img
            src={product.image_url}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              e.target.src =
                'https://placehold.co/600x400/1a1a1f/22c55e?text=FitGear';
            }}
          />
        </div>
      </Link>

      <div style={{ padding: 18 }}>
        <span className="badge" style={{ marginBottom: 8 }}>
          {product.category_name}
        </span>
        <Link to={`/products/${product.id}`}>
          <h3
            style={{
              fontSize: 16,
              fontWeight: 600,
              marginBottom: 6,
              lineHeight: 1.3,
            }}
          >
            {product.name}
          </h3>
        </Link>
        <p
          className="text-muted"
          style={{
            fontSize: 13,
            marginBottom: 14,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.description}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontWeight: 700, fontSize: 18 }}>
            ${Number(product.price).toFixed(2)}
          </span>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
