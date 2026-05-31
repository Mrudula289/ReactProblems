import { useState } from "react";

function Cart() {
  const [cart, setCart] = useState([
    "Laptop",
    "Mobile",
    "Headphone",
  ]);

  const removeItem = (itemToRemove) => {
    const updatedCart = cart.filter(
      (item) => item !== itemToRemove
    );

    setCart(updatedCart);
  };

  return (
    <div>
      <h1>Cart Items</h1>

      {cart.map((item, index) => (
        <div key={index}>
          {item}

          <button
            onClick={() => removeItem(item)}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cart;