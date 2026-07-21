import React from "react";

const Hero = () => {
  return (
    <main className="hero container">
      <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p className="hero-description">
          Your feet deserve premium comfort and style. We're here to help you find the perfect shoes for every occasion.
        </p>

        <div className="hero-btn">
          <button className="btn-primary">Shop Now</button>
          <button className="btn-secondary">View Category</button>
        </div>

        <div className="shopping">
            <p className="available-text">Also Available On</p>
            <div className="brand-icon">
              <span className="brand-badge">Amazon</span>
              <span className="brand-badge">Flipkart</span>
            </div>
        </div>
      </div>
      <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop" alt="Premium Shoes" />
      </div>
    </main>
  );
};

export default Hero;
