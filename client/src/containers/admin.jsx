import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../api/products";

const empty = { name: "", price: "", description: "", image: "", stock: "" };

function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      const res = await getProducts();
      setProducts(res.data.data);
    };
    loadProducts();
  }, []);

  const remove = async (id) => {
    try {
      await deleteProduct(id);
      setProducts(products.filter((p) => p._id !== id));
      if (editingId === id) cancelEdit();
    } catch (err) {
      alert(err.response?.data?.data || "the product is actually in use");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const startEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      price: product.price,
      description: product.description,
      image: product.image || "",
      stock: product.stock,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(empty);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };
    try {
      if (editingId) {
        const res = await updateProduct({ _id: editingId, ...data });
        setProducts(
          products.map((p) => (p._id === editingId ? res.data.data : p)),
        );
      } else {
        const res = await createProduct(data);
        setProducts([...products, res.data.data]);
      }
      cancelEdit();
    } catch (error) {
      alert(error.response?.data?.data || "error saving product");
    }
  };

  return (
    <div>
      <h1>Admin</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="price"
          type="number"
          min="0"
          step="0.01"
          placeholder="Price"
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
        <button>{editingId ? "Save" : "Create"}</button>
        {editingId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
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
          <button onClick={() => startEdit(product)}>Edit</button>
          <button onClick={() => remove(product._id)}>X</button>
        </div>
      ))}
    </div>
  );
}

export default Admin;
