import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getProducts, createProduct, deleteProduct } from "../api/products";

const empty = { name: "", price: "", description: "", image: "", stock: "" };

function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);

  useEffect(() => {
    const loadProducts = async () => {
      const res = await getProducts();
      setProducts(res.data.data);
    };
    loadProducts();
  }, []);

  const remove = async (id) => {
    await deleteProduct(id);
    setProducts(products.filter((p) => p._id !== id));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const create = async (e) => {
    e.preventDefault();
    try {
      const res = await createProduct({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      setProducts([...products, res.data.data]);
      setForm(empty);
    } catch (error) {
      alert(error.response?.data?.data || "error creating product");
    }
  };

  return (
    <div>
      <h1>Admin</h1>
      <form onSubmit={create}>
        <input
          name="name"
          placeholder="Nombre"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="price"
          type="number"
          min="0"
          step="0.01"
          placeholder="Precio"
          value={form.price}
          onChange={handleChange}
          required
        />
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <input
          name="image"
          placeholder="URL of the image"
          value={form.image}
          onChange={handleChange}
        />
        <input
          name="stock"
          type="number"
          min="0"
          placeholder="Stock"
          value={form.stock}
          onChange={handleChange}
          required
        />
        <button>Crear</button>
      </form>

      {products.map((product) => (
        <div key={product._id}>
          <h2>
            <Link to={`/product/${product._id}`}>{product.name}</Link>
          </h2>
          <p>{product.price} €</p>
          <p>Stock: {product.stock}</p>
          {product.image && (
            <img src={product.image} alt={product.name} width="200" />
          )}
          <button onClick={() => remove(product._id)}>X</button>
        </div>
      ))}
    </div>
  );
}

export default Admin;
