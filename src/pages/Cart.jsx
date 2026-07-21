import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Pages.css";

const Cart = ({ cartItems = [], onUpdateQuantity, onRemove, feedback, formatPrice }) => {
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.quantity * (item.priceValue || Number(String(item.price).replace(/[^\d]/g, ""))),
    0
  );
  const shipping = subtotal > 0 ? 99 : 0;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      setCheckoutMessage("Add at least one pair to complete your order.");
      return;
    }

    setCheckoutMessage("Successful purchase! Your order is confirmed. We’ll notify you when it ships.");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Your cart</h1>
        <p>Shop with confidence and enjoy fast delivery, secure checkout, and easy returns.</p>
      </div>

      <div className="container cart-page">
        <div className="cart-left">
          {feedback && <div className="cart-success">{feedback}</div>}
          {checkoutMessage && <div className="cart-success">{checkoutMessage}</div>}

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <h3>Your cart is empty</h3>
              <p>Add a pair of shoes to continue your shopping experience.</p>
              <Link to="/menu" className="btn-primary">
                Shop now
              </Link>
            </div>
          ) : (
            <div className="cart-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <div className="cart-badges">
                        <span>Free delivery</span>
                        <span>7-day return</span>
                      </div>
                      <div className="cart-meta">
                        <span className="price">{formatPrice(item.priceValue || Number(String(item.price).replace(/[^\d]/g, "")))}</span>
                        <div className="quantity-controls">
                          <button type="button" onClick={() => onUpdateQuantity(item.id, -1)}>-</button>
                          <span>{item.quantity}</span>
                          <button type="button" onClick={() => onUpdateQuantity(item.id, 1)}>+</button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button type="button" className="remove-btn" onClick={() => onRemove(item.id)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="cart-right">
          <div className="cart-summary">
            <h3>Order summary</h3>
            <div className="summary-row">
              <span>Items</span>
              <strong>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</strong>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <strong>{shipping === 0 ? "Free" : formatPrice(shipping)}</strong>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <button type="button" className="btn-primary full-width" onClick={handleCheckout}>
              Proceed to checkout
            </button>
            <p className="summary-note">Secure payment • Easy returns • 24/7 support</p>
          </div>

          <div className="app-promo">
            <h4>Download the app</h4>
            <p>Get faster checkout, order tracking, and exclusive deals right from your phone.</p>
            <span className="app-badge">Available on Android and iOS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
