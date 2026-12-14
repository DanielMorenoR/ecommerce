import { useParams } from "react-router";
import axios from "axios";
import { useState, useEffect } from "react";
import { URL } from "../config";

function Product() {
  const [product, setProduct] = useState(null);
  const { product_id } = useParams();

  useEffect(() => {
    const getProduct = async () => {
      const res = await axios.get(`${URL}/products/find_one/${product_id}`);
      setProduct(res.data.data);
    };
    getProduct();
  }, [product_id]);
  if (!product) return <p>Loading...</p>;
  return (
    <div>
      <h2>{product.name}</h2>
      {product.image && (
        <img src={product.image} alt={product.name} width="200" />
      )}
      <p>{product.description}</p>
      <p>{product.price} €</p>
      <p>Stock: {product.stock}</p>
    </div>
  );
}

export default Product;
