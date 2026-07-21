import React from "react";
import "./Pages.css";

const About = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>About STRIDE</h1>
        <p>Your journey to comfort and style</p>
      </div>

      <div className="container about-content">
        <section className="about-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2020, STRIDE has been committed to providing premium quality shoes 
            that combine comfort, style, and durability. Our mission is to help you find 
            the perfect shoes for every moment of your life.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            We believe that everyone deserves to walk in comfort and confidence. Our mission 
            is to deliver exceptional footwear that enhances your daily life, whether you're 
            running, walking, or exploring the world.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <h3>Quality</h3>
              <p>We use only premium materials and advanced manufacturing techniques</p>
            </div>
            <div className="value-card">
              <div className="value-icon">👟</div>
              <h3>Comfort</h3>
              <p>Every shoe is designed with your comfort as our top priority</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🎨</div>
              <h3>Style</h3>
              <p>Our designs are trendy and fashionable for modern consumers</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌍</div>
              <h3>Sustainability</h3>
              <p>We're committed to eco-friendly practices and materials</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Why Choose STRIDE?</h2>
          <ul className="features-list">
            <li>✓ Premium quality footwear at competitive prices</li>
            <li>✓ Wide range of styles for all occasions</li>
            <li>✓ Expert customer service and support</li>
            <li>✓ Fast and reliable delivery across India</li>
            <li>✓ Easy returns and exchanges policy</li>
            <li>✓ Regular new collections and latest designs</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Our Team</h2>
          <p>
            Our dedicated team of designers, quality experts, and customer service professionals 
            work tirelessly to ensure you get the best experience with STRIDE shoes. We're 
            passionate about footwear and committed to your satisfaction.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;
