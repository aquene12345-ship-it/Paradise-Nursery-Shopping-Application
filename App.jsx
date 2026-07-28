import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import CartItem from './CartItem';
import { useSelector } from 'react-redux';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  
  // Lấy tổng số lượng sản phẩm trong giỏ hàng để hiển thị lên Navbar
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="app-container">
      {/* Hiển thị Navbar nếu không phải đang ở trang Landing (Home) */}
      {currentPage !== 'landing' && (
        <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#2e7d32', padding: '15px 30px', color: 'white' }}>
          <div className="navbar-logo" onClick={() => setCurrentPage('landing')} style={{ cursor: 'pointer' }}>
            <h2 style={{ margin: 0 }}>Paradise Nursery</h2>
          </div>
          <div className="navbar-links">
            <button 
              onClick={() => setCurrentPage('landing')} 
              style={{ background: 'none', border: 'none', color: 'white', fontSize: '16px', marginLeft: '20px', cursor: 'pointer', fontWeight: currentPage === 'landing' ? 'bold' : 'normal' }}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage('products')} 
              style={{ background: 'none', border: 'none', color: 'white', fontSize: '16px', marginLeft: '20px', cursor: 'pointer', fontWeight: currentPage === 'products' ? 'bold' : 'normal' }}
            >
              Plants
            </button>
            <button 
              onClick={() => setCurrentPage('cart')} 
              style={{ background: 'none', border: 'none', color: 'white', fontSize: '16px', marginLeft: '20px', cursor: 'pointer', fontWeight: currentPage === 'cart' ? 'bold' : 'normal' }}
            >
              🛒 Cart ({totalQuantity})
            </button>
          </div>
        </nav>
      )}

      {/* Nội dung tương ứng với từng trang */}
      {currentPage === 'landing' && (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>
            <p>Where Green Meets Serenity</p>
            <AboutUs />
            <button className="get-started-button" onClick={() => setCurrentPage('products')}>
              Get Started
            </button>
          </div>
        </div>
      )}

      {currentPage === 'products' && (
        <ProductList />
      )}

      {currentPage === 'cart' && (
        <CartItem onContinueShopping={() => setCurrentPage('products')} />
      )}
    </div>
  );
}

export default App;
      )}
    </div>
  );
}

export default App;
