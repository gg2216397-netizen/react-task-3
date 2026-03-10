import React, { useState } from "react";

function Case() {
  const products = ["Laptop", "Mobile", "Keyboard"];
  const [search, setSearch] = useState("");

  const filtered = products.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <input
        type="text"
        placeholder="Search product"
        onChange={(e) => setSearch(e.target.value)}
      />
        {filtered.map((item, index) => (
        <p key={index}>{item}</p>
      ))}

      </div>
  );
}

export default Case;