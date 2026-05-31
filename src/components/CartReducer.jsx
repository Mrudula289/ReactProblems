import { useReducer } from "react";

const initialState = {
  cart: [],
  total: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM":
      return {
        cart: [...state.cart, action.payload],
        total: state.total + action.payload.price,
      };

    default:
      return state;
  }
}

function CartReducer() {
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div>
      <h1>Cart using useReducer</h1>

      <button
        onClick={() =>
          dispatch({
            type: "ADD_ITEM",
            payload: {
              name: "Laptop",
              price: 50000,
            },
          })
        }
      >
        Add Laptop
      </button>

      <button
        onClick={() =>
          dispatch({
            type: "ADD_ITEM",
            payload: {
              name: "Mobile",
              price: 20000,
            },
          })
        }
      >
        Add Mobile
      </button>

      <h2>Cart Items</h2>

      {state.cart.map((item, index) => (
        <p key={index}>
          {item.name} - ₹{item.price}
        </p>
      ))}

      <h2>Total Price: ₹{state.total}</h2>
    </div>
  );
}

export default CartReducer;