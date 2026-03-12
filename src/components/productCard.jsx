import React, { Component, useState } from "react";

class Conditions extends Component {
  render() {
    const products5 = [
      {
        id: 1,
        name: "Bluetooth Speaker",
        description: "Portable speaker with rich bass and stereo sound.",
        price: 49.99,
        specialPrice: 39.99,
        imageUrl: "https://m.media-amazon.com/images/I/81etAae966L._SX679_.jpg",
        rating: 4.3,
        reviews: 87,
        inStock: true,
        tags: ["electronics", "audio"],
      },
      {
        id: 2,
        name: "Smart Watch",
        description: "Fitness tracking with heart rate and GPS.",
        price: 129.99,
        specialPrice: null,
        imageUrl: "https://m.media-amazon.com/images/I/81etAae966L._SX679_.jpg",
        rating: 4.7,
        reviews: 210,
        inStock: true,
        tags: ["wearables", "fitness"],
      },
      {
        id: 3,
        name: "Laptop Stand",
        description: "Adjustable aluminum stand for laptops up to 17 inches.",
        price: 29.99,
        specialPrice: 24.99,
        imageUrl: "https://m.media-amazon.com/images/I/81etAae966L._SX679_.jpg",
        rating: 4.5,
        reviews: 56,
        inStock: true,
        tags: ["office", "accessory"],
      },
      {
        id: 4,
        name: "Noise Cancelling Earbuds",
        description: "In-ear wireless earbuds with active noise canceling.",
        price: 79.99,
        specialPrice: 69.99,
        imageUrl: "https://m.media-amazon.com/images/I/81etAae966L._SX679_.jpg",
        rating: 4.1,
        reviews: 104,
        inStock: false,
        tags: ["audio", "wireless"],
      },
      {
        id: 5,
        name: "USB-C Hub",
        description: "Multi-port hub with HDMI, USB 3.0, and SD card reader.",
        price: 34.99,
        specialPrice: null,
        imageUrl: "https://m.media-amazon.com/images/I/81etAae966L._SX679_.jpg",
        rating: 4.0,
        reviews: 38,
        inStock: true,
        tags: ["accessory", "laptop"],
      },
    ];

    return (
      <>
        <div class="container text-center">
          <div class="row">
            {products5.map((products5) => (
              <div class="col" alt={products5.id}>
                <div className="product-card">
                  <img
                    src={products5.imageUrl}
                    alt="Bluetooth Speaker"
                    className="product-image"
                  />
                  <div className="product-info">
                    <h3 className="product-name">{products5.name}</h3>
                    <p className="product-description">
                      {products5.description}
                    </p>
                    <div className="product-pricing">
                      <span className="special-price">
                        {products5.specialPrice}
                      </span>
                      <span className="original-price">{products5.price}</span>
                    </div>
                    <div className="product-rating">⭐ {products5.rating}</div>
                    <button className="add-to-cart">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }
}

export default Conditions;
