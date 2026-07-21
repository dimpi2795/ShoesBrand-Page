import React, { useState } from "react";
import "./App.css";
import Navigation from "./components/Navigation";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Location from "./pages/Location";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "" });
  const [authMessage, setAuthMessage] = useState("");

  const formatPrice = (value) => `₹${value.toLocaleString("en-IN")}`;

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...prevItems, { ...product, quantity: 1 }];
    });

    setFeedback(`${product.name} was added to your cart.`);
  };

  const updateQuantity = (id, change) => {
    setCartItems((prevItems) =>
      prevItems.flatMap((item) => {
        if (item.id !== id) return [item];

        const nextQuantity = item.quantity + change;
        return nextQuantity > 0 ? [{ ...item, quantity: nextQuantity }] : [];
      })
    );

    if (change < 0) {
      setFeedback("Item was removed from your cart.");
    }
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
    setFeedback("Item was removed from your cart.");
  };

  const openAuthModal = (mode = "login") => {
    setAuthMode(mode);
    setAuthMessage("");
    setAuthForm({ name: "", email: "", password: "" });
    setIsAuthOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthOpen(false);
    setAuthMessage("");
  };

  const handleAuthChange = (e) => {
    const { name, value } = e.target;
    setAuthForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();

    if (authMode === "login") {
      if (!authForm.email || !authForm.password) {
        setAuthMessage("Please enter your email and password.");
        return;
      }
      setAuthMessage("Login successful. Welcome back!");
      setIsAuthOpen(false);
      return;
    }

    if (!authForm.name || !authForm.email || !authForm.password) {
      setAuthMessage("Please fill in all the fields.");
      return;
    }

    setAuthMessage("Account created successfully!");
    setIsAuthOpen(false);
  };

  return (
    <Router>
      <div>
        <Navigation onOpenAuth={openAuthModal} />
        {isAuthOpen && (
          <div className="auth-modal-overlay" onClick={closeAuthModal}>
            <div className="auth-modal-card" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="auth-close" onClick={closeAuthModal}>
                ×
              </button>
              <h2>{authMode === "login" ? "Welcome back" : "Create account"}</h2>
              <p>
                {authMode === "login"
                  ? "Log in to continue shopping with your favorite pair of shoes."
                  : "Join BrandPage to save favorites and check out faster."}
              </p>
              <form className="auth-form" onSubmit={handleAuthSubmit}>
                {authMode === "signup" && (
                  <>
                    <label>Full name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={authForm.name}
                      onChange={handleAuthChange}
                    />
                  </>
                )}

                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={authForm.email}
                  onChange={handleAuthChange}
                />

                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder={authMode === "login" ? "Enter your password" : "Create a password"}
                  value={authForm.password}
                  onChange={handleAuthChange}
                />

                <button type="submit" className="btn-primary">
                  {authMode === "login" ? "Login" : "Sign Up"}
                </button>
                {authMessage && <p className="auth-message">{authMessage}</p>}
              </form>

              <div className="auth-switch">
                {authMode === "login" ? (
                  <>
                    <span>New here?</span>
                    <button type="button" className="auth-link-btn" onClick={() => setAuthMode("signup")}>
                      Create account
                    </button>
                  </>
                ) : (
                  <>
                    <span>Already have an account?</span>
                    <button type="button" className="auth-link-btn" onClick={() => setAuthMode("login")}>
                      Login
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu onAddToCart={addToCart} />} />
          <Route path="/location" element={<Location />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/cart"
            element={
              <Cart
                cartItems={cartItems}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
                feedback={feedback}
                formatPrice={formatPrice}
              />
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
