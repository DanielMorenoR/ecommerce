import { useEffect, useState } from "react";
import axios from "axios";
import { URL } from "../config";
import { Link } from "react-router";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      const res = await axios.get(`${URL}/products/find_all`);
      setProducts(res.data.data);
    };
    getProducts();
  }, []);
  return (
    <div>
      <h1>Products</h1>
      {products.map((product) => (
        <div key={product._id}>
          <h2>
            <Link to={`/product/${product._id}`}>{product.name}</Link>
          </h2>
          <p>{product.price} €</p>
          {product.image && (
            <img src={product.image} alt={product.name} width="200" />
          )}
        </div>
      ))}
    </div>
  );
}

export default Home;
