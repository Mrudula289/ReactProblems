import { useState } from "react";

function CartDemo() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div>
      <h1>Shopping Cart</h1>

      <button onClick={() => addToCart("Laptop")}>
        Add Laptop
      </button>

      <button onClick={() => addToCart("Mobile")}>
        Add Mobile
      </button>

      <button onClick={() => addToCart("Headphone")}>
        Add Headphone
      </button>

      <h2>Cart Items</h2>

      <ul>
        {cart.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>Total Items: {cart.length}</h3>
    </div>
  );
}

export default CartDemo;