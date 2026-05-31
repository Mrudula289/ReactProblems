function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
    },
    {
      id: 2,
      name: "Mobile",
      price: 20000,
    },
    {
      id: 3,
      name: "Headphone",
      price: 3000,
    },
  ];

  const addToCart = (product) => {
    console.log(`${product.name} Added To Cart`);
  };

  return (
    <div>
      <h1>Product List</h1>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>

          <button
            onClick={() => addToCart(product)}
          >
            Add To Cart
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default ProductList;