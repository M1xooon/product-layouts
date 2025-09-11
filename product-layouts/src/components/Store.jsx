import React, { useState } from "react";
import CardsView from "./CardsView";
import ListView from "./ListView";
import "../App.css";

export default function Store({ products }) {
  const [view, setView] = useState("cards");

  return (
    <div className="store">
      <div className="toolbar">
        <button onClick={() => setView("cards")} className="material-icons">
          view_module
        </button>
        <button onClick={() => setView("list")} className="material-icons">
          view_list
        </button>
      </div>

      {view === "cards" ? (
        <CardsView cards={products} />
      ) : (
        <ListView items={products} />
      )}
    </div>
  );
}
