import { useState } from "react";
import Counter from "./components/Counter";
import Stopwatch from "./components/Stopwatch";
import JokeApp from "./components/JokeApp";
import Login from "./components/Login";
import ProductList from "./components/ProductList";
import CartDemo from "./components/CartDemo";
import RemoveCart from "./components/RemoveCart";
import Navbar from "./components/Navbar";
import { CartContext } from "./CartContext";
import CartReducer from "./components/CartReducer";
import SearchProducts from "./components/SearchProducts";

function App() {
  const [cart] = useState([
    "Laptop",
    "Mobile",
    "Headphone",
  ]);

  return (
    <CartContext.Provider value={cart}>
      <Navbar />

      <Counter />
      <Stopwatch />
      <JokeApp />
      <Login />
      <ProductList />
      <CartDemo />
      <RemoveCart />
      <CartReducer />
      <SearchProducts />
    </CartContext.Provider>
  );
}

export default App;