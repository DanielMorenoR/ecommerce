import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./components/navbar";
import Home from "./containers/home";
import Product from "./containers/product";
import Login from "./containers/login";
import Admin from "./containers/admin";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/login" element={<Login />} />
        <Route path="/product/:product_id" element={<Product />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
