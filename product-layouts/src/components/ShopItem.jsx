import React from "react";

export default function ShopItem({ product }) {
  return (
    <div className="shop-item">
      <img src={product.img} alt={product.name} className="item-img" />
      <h3>{product.name}</h3>
      <p className="color">{product.color}</p>
      <p className="price">${product.price}</p>
      <button>Add to cart</button>
    </div>
  );
}
