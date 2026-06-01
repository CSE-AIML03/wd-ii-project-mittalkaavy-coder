import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Initialize cart from LocalStorage or empty array
  const [cart, setCart] = useState(() => {
    const savedData = localStorage.getItem('amazonCart');
    return savedData ? JSON.parse(savedData) : [];
  });

  // Update LocalStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('amazonCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    // You can trigger your Toast Notification here later!
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};