import React from "react";
import Store from "./components/Store";
import products from "./data";

export default function App() {
  return <Store products={products} />;
}
