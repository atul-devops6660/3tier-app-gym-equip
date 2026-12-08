import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>Your cart is empty</h1>
        <p className="text-muted" style={{ marginBottom: 28 }}>
          Looks like you haven’t added any equipment yet.
        </p>
        <Link to="/products" className="btn btn-primary">
          Browse Equipment
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 32,
        }}
      >
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>
          Cart ({totalItems} items)
        </h1>
        <button className="btn btn-outline btn-sm" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 320px',
          gap: 32,
        }}
      >
        {/* Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {cart.map((item) => (
            <div
              key={item.id}
              className="card"
              style={{
                display: 'flex',
                gap: 16,
                padding: 16,
                alignItems: 'center',
              }}
            >
              <img
                src={item.image_url}
                alt={item.name}
                style={{
                  width: 90,
                  height: 90,
                  objectFit: 'cover',
                  borderRadius: 8,
                }}
                onError={(e) => {
                  e.target.src =
                    'https://placehold.co/90x90/1a1a1f/22c55e?text=FG';
                }}
              />
              <div style={{ flex: 1 }}>
                <Link
                  to={`/products/${item.id}`}
                  style={{ fontWeight: 600, fontSize: 16 }}
                >
                  {item.name}
                </Link>
                <p className="text-muted" style={{ fontSize: 14 }}>
                  ${Number(item.price).toFixed(2)} each
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                }}
              >
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  style={{ padding: '6px 12px', color: 'var(--text)' }}
                >
                  −
                </button>
                <span style={{ padding: '0 10px', fontWeight: 600 }}>
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  style={{ padding: '6px 12px', color: 'var(--text)' }}
                >
                  +
                </button>
              </div>

              <div style={{ fontWeight: 700, minWidth: 80, textAlign: 'right' }}>
                ${(Number(item.price) * item.quantity).toFixed(2)}
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                style={{ color: 'var(--danger)', fontSize: 14, padding: 8 }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div
          className="card"
          style={{ padding: 24, height: 'fit-content', position: 'sticky', top: 90 }}
        >
          <h3 style={{ fontSize: 18, marginBottom: 20 }}>Order Summary</h3>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <span className="text-muted">Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 20,
              paddingBottom: 20,
              borderBottom: '1px solid var(--border)',
            }}
          >
            <span className="text-muted">Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: 700,
              fontSize: 20,
              marginBottom: 24,
            }}
          >
            <span>Total</span>
            <span style={{ color: 'var(--accent)' }}>
              ${totalPrice.toFixed(2)}
            </span>
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }}>
            Proceed to Checkout
          </button>
          <p
            className="text-muted"
            style={{ fontSize: 12, textAlign: 'center', marginTop: 12 }}
          >
            Checkout is demo only in this version.
          </p>
        </div>
      </div>
    </div>
  );
}
