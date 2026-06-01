import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ id, title, price, rating, image, discount }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product" style={{ backgroundColor: 'white', padding: '20px', margin: '10px', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1 }}>
      <img src={image} alt={title} style={{ height: '200px', objectFit: 'contain', marginBottom: '15px' }} />
      <div className="product__info" style={{ width: '100%', marginBottom: '15px' }}>
        <p style={{ fontWeight: 'bold' }}>{title}</p>
        <p style={{ color: '#007185', fontSize: '14px' }}>Save {discount}%</p>
        <p className="product__price" style={{ fontSize: '20px', fontWeight: 'bold', marginTop: '5px' }}>
          ₹{price}
        </p>
        <div className="product__rating" style={{ color: 'var(--amz-yellow)' }}>
          {Array(rating).fill().map((_, i) => (
            <span key={i}>⭐</span>
          ))}
        </div>
      </div>
      <button className="btn-primary" onClick={() => addToCart({ id, title, price, image })} style={{ width: '100%', marginTop: 'auto' }}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;