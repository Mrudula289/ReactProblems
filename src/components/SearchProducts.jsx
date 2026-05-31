import { useState } from "react";

function SearchProducts() {
  const products = [
    "Laptop",
    "Mobile",
    "Headphone",
    "Mouse",
    "Keyboard",
  ];

  const [search, setSearch] = useState("");

  const filteredProducts = products.filter(
    (product) =>
      product
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Search Products</h1>

      <input
        type="text"
        placeholder="Search Product"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <h2>Products</h2>

      {filteredProducts.map((product, index) => (
        <p key={index}>{product}</p>
      ))}
    </div>
  );
}

export default SearchProducts;