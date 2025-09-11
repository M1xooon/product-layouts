import React from "react";

export default function ShopCard({ product }) {
  return (
    <div className="shop-card">
      <h3>{product.name}</h3>
      <div className="card-img">
        <img src={product.img} alt={product.name} />
      </div>
      <p className="color">{product.color}</p>
      <p className="price">${product.price}</p>
      <button>Add to cart</button>
    </div>
  );
}
