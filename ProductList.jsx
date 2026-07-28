import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  
  // Trạng thái theo dõi sản phẩm nào đã được thêm vào giỏ hàng để đổi trạng thái nút bấm
  const [addedToCart, setAddedToCart] = useState({});

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { name: "Snake Plant", image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg", cost: "$15", description: "Produces oxygen at night, improving air quality." },
        { name: "Spider Plant", image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg", cost: "$12", description: "Filters formaldehyde and xylene." }
      ]
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        { name: "Lavender", image: "https://cdn.pixabay.com/photo/2016/04/19/19/27/lavender-1339397_1280.jpg", cost: "$20", description: "Calming scent, used in aromatherapy." },
        { name: "Jasmine", image: "https://cdn.pixabay.com/photo/2017/03/18/16/09/jasmine-2154381_1280.jpg", cost: "$18", description: "Sweet fragrance, blooms beautiful white flowers." }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  // Tính tổng số lượng sản phẩm trong giỏ hàng hiển thị trên header
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="product-list-container">
      <div className="header">
        <h2>Paradise Nursery - Plant Catalog</h2>
        <div className="cart-indicator">🛒 Cart: {totalCartItems}</div>
      </div>
      {plantsArray.map((category, index) => (
        <div key={index} className="category-section">
          <h3>{category.category}</h3>
          <div className="plants-grid">
            {category.plants.map((plant, plantIndex) => (
              <div key={plantIndex} className="plant-card">
                <img src={plant.image} alt={plant.name} className="plant-image" />
                <h4>{plant.name}</h4>
                <p>{plant.description}</p>
                <p className="plant-price">{plant.cost}</p>
                <button
                  className={`add-to-cart-btn ${addedToCart[plant.name] ? 'added' : ''}`}
                  onClick={() => handleAddToCart(plant)}
                  disabled={addedToCart[plant.name]}
                >
                  {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;