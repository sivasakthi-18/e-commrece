import { useEffect, useState } from "react";
import API from "../api/axios";

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", price: "", category: "", stock: "", image: "" });

  useEffect(() => {
    API.get("/products").then((res) => setProducts(res.data));
    API.get("/orders/all").then((res) => setOrders(res.data));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addProduct = async () => {
    try {
      const res = await API.post("/products", form);
      setProducts([...products, res.data.product]);
      alert("Product added!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  const deleteProduct = async (id) => {
    await API.delete(`/products/${id}`);
    setProducts(products.filter((p) => p._id !== id));
  };

  const updateStatus = async (id, status) => {
    await API.put(`/orders/${id}`, { status });
    setOrders(orders.map((o) => o._id === id ? { ...o, status } : o));
  };

  return (
    <div style={styles.container}>
      <h2>Admin Panel ⚙️</h2>

      {/* Add Product */}
      <div style={styles.card}>
        <h3>Add New Product</h3>
        {["name", "description", "price", "category", "stock", "image"].map((field) => (
          <input key={field} style={styles.input} name={field} placeholder={field} onChange={handleChange} />
        ))}
        <button style={styles.btn} onClick={addProduct}>Add Product</button>
      </div>

      {/* Products List */}
      <h3>All Products</h3>
      {products.map((p) => (
        <div key={p._id} style={styles.row}>
          <span>{p.name} — ₹{p.price}</span>
          <button style={styles.deleteBtn} onClick={() => deleteProduct(p._id)}>Delete</button>
        </div>
      ))}

      {/* Orders List */}
      <h3 style={{ marginTop: "32px" }}>All Orders</h3>
      {orders.map((o) => (
        <div key={o._id} style={styles.row}>
          <span>{o.user?.name} — ₹{o.totalAmount} — {o.status}</span>
          <select style={styles.select} value={o.status} onChange={(e) => updateStatus(o._id, e.target.value)}>
            <option value="pending">Pending</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: { padding: "24px" },
  card: { background: "#fff", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: "24px", display: "flex", flexDirection: "column", gap: "10px" },
  input: { padding: "10px", borderRadius: "6px", border: "1px solid #ddd" },
  btn: { backgroundColor: "#1a1a2e", color: "white", padding: "10px", border: "none", borderRadius: "6px", cursor: "pointer" },
  row: { background: "#fff", padding: "12px 16px", borderRadius: "8px", boxShadow: "0 1px 4px rgba(0,0,0,0.1)", marginBottom: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  deleteBtn: { backgroundColor: "#e94560", color: "white", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" },
  select: { padding: "6px", borderRadius: "6px", border: "1px solid #ddd" },
};

export default AdminPanel;