import { useContext } from "react";
import { CartContext } from "../context/cartContext";
export default function Cart() {
  const { cart } = useContext(CartContext);
  if (cart.length === 0) {
    return <p>Your cart is empty</p>;
  }
  return <p>hello</p>;
}
