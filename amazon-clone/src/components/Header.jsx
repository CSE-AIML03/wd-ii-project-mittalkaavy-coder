import React, { useContext } from 'react';
import { FaSearch, FaShoppingCart, FaMapMarkerAlt } from 'react-icons/fa';
import { CartContext } from '../context/CartContext';
import './Header.css'; // Add standard CSS for flexbox layout

const Header = () => {
  const { cart } = useContext(CartContext);

  return (
    <nav className="header" style={{ backgroundColor: 'var(--amz-dark)', color: 'white', padding: '10px 20px', display: 'flex', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
      
      {/* Logo Placeholder */}
      <div className="header__logo" style={{ fontSize: '24px', fontWeight: 'bold', marginRight: '20px' }}>
        amazon<span style={{color: 'var(--amz-yellow)'}}>.in</span>
      </div>

      {/* Location */}
      <div className="header__location flex-row" style={{ marginRight: '20px' }}>
        <FaMapMarkerAlt />
        <div style={{ marginLeft: '5px', fontSize: '12px' }}>
          <p>Deliver to</p>
          <strong style={{ fontSize: '14px' }}>India</strong>
        </div>
      </div>

      {/* Search Bar */}
      <div className="header__search" style={{ display: 'flex', flex: 1, borderRadius: '4px', overflow: 'hidden' }}>
        <select style={{ backgroundColor: '#f3f3f3', border: 'none', padding: '10px' }}>
          <option>All Categories</option>
          <option>Electronics</option>
        </select>
        <input type="text" style={{ flex: 1, padding: '10px', border: 'none' }} placeholder="Search Amazon.in" />
        <button style={{ backgroundColor: 'var(--amz-orange)', border: 'none', padding: '10px 15px', cursor: 'pointer' }}>
          <FaSearch color="#111" />
        </button>
      </div>

      {/* Nav Links */}
      <div className="header__nav" style={{ display: 'flex', gap: '20px', marginLeft: '20px' }}>
        <div className="nav__option">
          <span style={{ fontSize: '12px' }}>Hello, Sign in</span>
          <strong style={{ display: 'block', fontSize: '14px' }}>Account & Lists</strong>
        </div>
        
        <div className="nav__option">
          <span style={{ fontSize: '12px' }}>Returns</span>
          <strong style={{ display: 'block', fontSize: '14px' }}>& Orders</strong>
        </div>

        {/* Cart */}
        <div className="nav__cart flex-row" style={{ fontSize: '18px', fontWeight: 'bold' }}>
          <FaShoppingCart size={24} />
          <span style={{ color: 'var(--amz-orange)', marginLeft: '5px' }}>{cart.length}</span>
        </div>
      </div>
    </nav>
  );
};

export default Header;