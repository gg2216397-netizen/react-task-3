import React from "react";

function Map() {
  const products = [];

  return (
    <div>
      <h2>Product List</h2>

      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        products.map((p) => <p key={p.id}>{p.name}</p>)
      )}

    </div>
  );
}

export default Map;

