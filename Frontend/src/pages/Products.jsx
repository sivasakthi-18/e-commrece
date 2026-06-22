import { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Products = () => {
  const [products, setProducts] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    API.get("/products").then((res) => setProducts(res.data));
  }, []);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item._id === product._id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>All Products</h2>
      <div style={styles.grid}>
        {products.map((product) => (
          <div key={product._id} style={styles.card}>
            <h3>{product.name}</h3>
            <p style={styles.desc}>{product.description}</p>
            <p style={styles.price}>₹{product.price}</p>
            <p style={styles.stock}>Stock: {product.stock}</p>
            {user && (
              <button style={styles.btn} onClick={() => addToCart(product)}>
                Add to Cart 🛒
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: "24px" },
  title: { textAlign: "center", marginBottom: "24px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px" },
  card: { background: "#fff", padding: "20px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" },
  desc: { color: "#666", fontSize: "14px" },
  price: { fontWeight: "bold", fontSize: "18px", color: "#1a1a2e" },
  stock: { color: "#888", fontSize: "13px" },
  btn: { backgroundColor: "#1a1a2e", color: "white", padding: "8px 16px", border: "none", borderRadius: "6px", cursor: "pointer", width: "100%", marginTop: "8px" },
};

export default Products;