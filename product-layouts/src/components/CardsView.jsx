import React from "react";
import ShopCard from "./ShopCard";

export default function CardsView({ cards }) {
  return (
    <div className="cards-view">
      {cards.map((product, i) => (
        <ShopCard key={i} product={product} />
      ))}
    </div>
  );
}
