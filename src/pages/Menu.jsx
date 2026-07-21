import React from "react";
import { useNavigate } from "react-router-dom";
import "./Pages.css";

const Menu = ({ onAddToCart }) => {
  const navigate = useNavigate();

  const shoes = [
    {
      id: 1,
      name: "Running Pro",
      price: "₹4,999",
      priceValue: 4999,
      originalPrice: "₹7,999",
      description: "Professional running shoes with advanced cushioning",
      rating: "4.8",
      tag: "Best Seller",
      delivery: "Free delivery over ₹1,000",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop"
    },
    {
      id: 2,
      name: "Casual Comfort",
      price: "₹3,499",
      priceValue: 3499,
      originalPrice: "₹5,999",
      description: "Comfortable casual shoes for everyday wear",
      rating: "4.6",
      tag: "Trending",
      delivery: "Today’s deal",
      image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop"
    },
    {
      id: 3,
      name: "Sports Elite",
      price: "₹5,999",
      priceValue: 5999,
      originalPrice: "₹8,999",
      description: "High-performance sports shoes",
      rating: "4.9",
      tag: "Prime",
      delivery: "Express delivery",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop"
    },
    {
      id: 4,
      name: "Urban Walk",
      price: "₹2,999",
      priceValue: 2999,
      originalPrice: "₹4,499",
      description: "Stylish urban walking shoes",
      rating: "4.4",
      tag: "New Arrival",
      delivery: "Free delivery",
      image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop"
    },
    {
      id: 5,
      name: "Trail Blazer",
      price: "₹6,499",
      priceValue: 6499,
      originalPrice: "₹9,499",
      description: "Rugged shoes for outdoor adventures",
      rating: "4.7",
      tag: "Outdoor",
      delivery: "Fast dispatch",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgB9lf8ykEV3MI5U5YgpJMHRg7oLqMK007zGWuo4fNZQ&s=10"
    },
    {
      id: 6,
      name: "Classic Style",
      price: "₹3,999",
      priceValue: 3999,
      originalPrice: "₹5,499",
      description: "Timeless classic shoe design",
      rating: "4.5",
      tag: "Classic",
      delivery: "Free return",
      image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop"
    }
  ];

  const handleAddToCart = (shoe) => {
    onAddToCart(shoe);
    navigate("/cart");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Shop the best shoes online</h1>
        <p>Discover premium footwear with fast delivery, great prices, and easy checkout.</p>
      </div>

      <div className="container">
        <div className="shop-highlights">
          <div className="highlight-pill">⚡ Fast delivery</div>
          <div className="highlight-pill">✅ Secure checkout</div>
          <div className="highlight-pill">⭐ Top rated products</div>
        </div>

        <div className="products-grid">
          {shoes.map((shoe) => (
            <div key={shoe.id} className="product-card">
              <div className="product-image">
                <span className="product-badge">{shoe.tag}</span>
                <img src={shoe.image} alt={shoe.name} />
              </div>
              <div className="product-info">
                <div className="product-top-row">
                  <span className="rating">★ {shoe.rating}</span>
                  <span className="delivery">{shoe.delivery}</span>
                </div>
                <h3>{shoe.name}</h3>
                <p className="product-description">{shoe.description}</p>
                <div className="price-row">
                  <div>
                    <span className="price">{shoe.price}</span>
                    <span className="old-price">{shoe.originalPrice}</span>
                  </div>
                </div>
                <div className="product-footer">
                  <button type="button" className="btn-secondary small-btn" onClick={() => handleAddToCart(shoe)}>
                    Add to cart
                  </button>
                  <button type="button" className="btn-primary small-btn" onClick={() => handleAddToCart(shoe)}>
                    Buy now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
