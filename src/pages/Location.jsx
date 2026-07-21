import React from "react";
import "./Pages.css";

const Location = () => {
  const stores = [
    {
      id: 1,
      name: "STRIDE Downtown",
      address: "123 Main Street, Delhi 110001",
      phone: "+91-11-4050-1234",
      email: "delhi@stride.com",
      hours: "10:00 AM - 9:00 PM",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      name: "STRIDE Mall",
      address: "456 Central Plaza, Mumbai 400001",
      phone: "+91-22-6750-5678",
      email: "mumbai@stride.com",
      hours: "10:00 AM - 10:00 PM",
      image: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      name: "STRIDE Cyber City",
      address: "789 Tech Park, Bangalore 560001",
      phone: "+91-80-6789-9012",
      email: "bangalore@stride.com",
      hours: "10:00 AM - 9:00 PM",
      image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      name: "STRIDE Express",
      address: "321 Market Street, Pune 411001",
      phone: "+91-20-2555-3333",
      email: "pune@stride.com",
      hours: "9:00 AM - 8:00 PM",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=300&h=200&fit=crop"
    }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Our Stores</h1>
        <p>Visit our premium shoe stores across India</p>
      </div>

      <div className="container">
        <div className="stores-grid">
          {stores.map((store) => (
            <div key={store.id} className="store-card">
              <div className="store-image">
                <img src={store.image} alt={store.name} />
              </div>
              <div className="store-info">
                <h3>{store.name}</h3>
                <div className="store-details">
                  <p><strong>📍 Address:</strong> {store.address}</p>
                  <p><strong>📞 Phone:</strong> <a href={`tel:${store.phone}`}>{store.phone}</a></p>
                  <p><strong>📧 Email:</strong> <a href={`mailto:${store.email}`}>{store.email}</a></p>
                  <p><strong>🕐 Hours:</strong> {store.hours}</p>
                </div>
                <button className="btn-primary">Get Directions</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Location;
