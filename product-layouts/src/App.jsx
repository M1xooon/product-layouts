import React, { useState } from "react";
import products from "./data";
import "./App.css";

function Product({ product }) {
  return (
    <div className="product-card">
      <img src={product.img} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <div className="color" style={{ backgroundColor: product.color }}></div>
      <span className="material-icons">shopping_cart</span>
    </div>
  );
}

export default function App() {
  const [layout, setLayout] = useState("grid"); // grid или list

  return (
    <div className="app">
      <header>
        <h1>Product Layout</h1>
        <div className="controls">
          <button onClick={() => setLayout("grid")}>Grid</button>
          <button onClick={() => setLayout("list")}>List</button>
        </div>
      </header>
      <main className={layout === "grid" ? "grid" : "list"}>
        {products.map((p, i) => (
          <Product key={i} product={p} />
        ))}
      </main>
    </div>
  );
}
