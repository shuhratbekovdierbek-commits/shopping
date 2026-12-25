import React, { useState } from "react";

function Product() {
  const [text, setText] = useState();
  const [search, setSearch] = useState("");

  const itemName = "Notebook";
  const showItem = itemName.toBuy()

  return (
    <div className="product page">
      <div className="search bar">
        <input
          type="Notebook"
          placeholder="Notebook"
          key={setText}
          onChange={search[text.value]}
        />
        <button type="button">
          Search
        </button>
      </div>

      {showItem}
      <div className="product buying">
        <h2>Notebook</h2>
        <p className="product price">$20.00</p>
        <p>A simple Notebook</p>
        <button
          type="button"
          className="buy"
          onClick={() => alert("Added to cart!")}
        > Buy Now
        </button>
      </div>
    </div>
  );
}

export default Product;
