import { BrowserRouter, Routes, Route, Link } from "react-router";
import Navbar from "./components/navbar";
import Home from "./containers/home";
import Product from "./containers/product";
import Login from "./containers/login";
import Admin from "./containers/admin";
import ProtectedRoute from "./components/protectedRoute";
import Register from "./containers/register";
import { CartProvider } from "./context/cartContext";
import Cart from "./containers/cart";
function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user/login" element={<Login />} />
          <Route path="/product/:product_id" element={<Product />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />
          <Route path="/user/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
