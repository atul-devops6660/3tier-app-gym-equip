import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header
      style={{
        background: 'rgba(15,15,17,0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 70,
        }}
      >
        <Link to="/" style={{ fontWeight: 800, fontSize: 22, letterSpacing: '-0.5px' }}>
          Fit<span style={{ color: 'var(--accent)' }}>Gear</span>
        </Link>

        <nav style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          <NavLink
            to="/"
            style={({ isActive }) => ({
              fontWeight: 500,
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
            })}
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            style={({ isActive }) => ({
              fontWeight: 500,
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
            })}
          >
            Equipment
          </NavLink>
          <Link
            to="/cart"
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontWeight: 500,
            }}
          >
            Cart
            {totalItems > 0 && (
              <span
                style={{
                  background: 'var(--accent)',
                  color: '#000',
                  fontSize: 12,
                  fontWeight: 700,
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {totalItems}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
