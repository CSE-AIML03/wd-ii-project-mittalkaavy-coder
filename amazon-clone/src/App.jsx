import React from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';

// Sample Data (You can move this to a separate JSON/JS file)
const sampleProducts = [
  {
    id: "1",
    title: "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
    price: 29990,
    rating: 5,
    discount: 15,
    image: "https://m.media-amazon.com/images/I/61vJtKbAssL._SX522_.jpg"
  },
  {
    id: "2",
    title: "Atomic Habits by James Clear",
    price: 499,
    rating: 5,
    discount: 30,
    image: "https://m.media-amazon.com/images/I/91bYsX41DVL._AC_SY200_.jpg"
  },
  {
    id: "3",
    title: "Logitech MX Master 3S Wireless Mouse",
    price: 8999,
    rating: 4,
    discount: 10,
    image: "https://m.media-amazon.com/images/I/61lFmZk62UL._SX679_.jpg"
  }
];

function App() {
  return (
    <div className="app">
      <Header />
      
      {/* Main Content Area */}
      <main style={{ maxWidth: '1500px', margin: '0 auto' }}>
        {/* Hero Banner Placeholder */}
        <div style={{ width: '100%', height: '300px', background: 'linear-gradient(to bottom, #84d8e3, var(--background-gray))', marginBottom: '-50px', zIndex: 0 }} />

        {/* Product Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', padding: '20px', position: 'relative', zIndex: 1 }}>
          {sampleProducts.map((item) => (
            <ProductCard 
              key={item.id}
              id={item.id}
              title={item.title}
              price={item.price}
              rating={item.rating}
              discount={item.discount}
              image={item.image}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;