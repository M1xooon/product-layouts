import React from "react";
import ShopItem from "./ShopItem";

export default function ListView({ items }) {
  return (
    <div className="list-view">
      {items.map((product, i) => (
        <ShopItem key={i} product={product} />
      ))}
    </div>
  );
}
