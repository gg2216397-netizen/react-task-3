import React from 'react'
function App() {
  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile" },
    { id: 3, name: "Headphone" }
  ];

  return (
    <div>
      <h2>Product List</h2>

      {products.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}

    </div>
  );
}

export default App;


