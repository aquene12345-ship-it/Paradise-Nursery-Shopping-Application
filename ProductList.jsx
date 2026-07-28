import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [addedToCart, setAddedToCart] = useState({});

  // Danh sách cây trồng có ít nhất 6 cây độc lập (chia thành 2 danh mục)
  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { name: "Snake Plant", image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg", cost: "$15", description: "Produces oxygen at night, improving air quality." },
        { name: "Spider Plant", image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg", cost: "$12", description: "Filters formaldehyde and xylene." },
        { name: "Peace Lily", image: "https://cdn.pixabay.com/photo/2018/02/03/15/33/flower-3127419_1280.jpg", cost: "$18", description: "Removes toxins and blooms elegant white flowers." }
      ]
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        { name: "Lavender", image: "https://cdn.pixabay.com/photo/2016/04/19/19/27/lavender-1339397_1280.jpg", cost: "$20", description: "Calming scent, used in aromatherapy." },
        { name: "Jasmine", image: "https://cdn.pixabay.com/photo/2017/03/18/16/09/jasmine-2154381_1280.jpg", cost: "$18", description: "Sweet fragrance, blooms beautiful white flowers." },
        { name: "Rosemary", image: "https://cdn.pixabay.com/photo/2016/09/08/19/52/rosemary-1655642_1280.jpg", cost: "$14", description: "Fragrant herb with needle-like leaves." }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart(prevState => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  return (
    <div className="product-list-container">
      <h2 style={{ textAlign: 'center', margin: '20px 0' }}>Our Houseplants Collection</h2>
      {plantsArray.map((category, index) => (
        <div key={index} className="category-section">
          <h3 style={{ margin: '20px 30px' }}>{category.category}</h3>
          <div className="plants-grid" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
            {category.plants.map((plant, plantIndex) => (
              <div key={plantIndex} className="plant-card" style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', width: '250px', textAlign: 'center', background: '#fff' }}>
                <img src={plant.image} alt={plant.name} className="plant-image" style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '4px' }} />
                <h4 style={{ margin: '10px 0 5px' }}>{plant.name}</h4>
                <p style={{ fontSize: '13px', color: '#666', height: '40px' }}>{plant.description}</p>
                <p className="plant-price" style={{ fontWeight: 'bold', color: '#2e7d32' }}>{plant.cost}</p>
                <button
                  className={`add-to-cart-btn ${addedToCart[plant.name] ? 'added' : ''}`}
                  onClick={() => handleAddToCart(plant)}
                  disabled={addedToCart[plant.name]}
                  style={{
                    backgroundColor: addedToCart[plant.name] ? '#9e9e9e' : '#2e7d32',
                    color: 'white',
                    border: 'none',
                    padding: '8px 15px',
                    borderRadius: '4px',
                    cursor: addedToCart[plant.name] ? 'not-allowed' : 'pointer'
                  }}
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
