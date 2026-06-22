import { useState, useEffect } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = async () => {
    try {
      const products = cart.map((item) => ({ product: item._id, quantity: item.quantity }));
      await API.post("/orders", { products, totalAmount });
      localStorage.removeItem("cart");
      alert("Order placed successfully!");
      navigate("/orders");
    } catch (err) {
      alert(err.response?.data?.message || "Order failed");
    }
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => item._id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <div style={styles.container}>
      <h2>Your Cart 🛒</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item._id} style={styles.card}>
              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}</p>
              </div>
              <button style={styles.removeBtn} onClick={() => removeItem(item._id)}>Remove</button>
            </div>
          ))}
          <h3 style={styles.total}>Total: ₹{totalAmount}</h3>
          <button style={styles.btn} onClick={placeOrder}>Place Order</button>
        </>
      )}
    </div>
  );
};

const styles = {
  container: { padding: "24px", maxWidth: "600px", margin: "0 auto" },
  card: { background: "#fff", padding: "16px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  removeBtn: { backgroundColor: "#e94560", color: "white", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" },
  total: { textAlign: "right", fontSize: "20px" },
  btn: { backgroundColor: "#1a1a2e", color: "white", padding: "12px 24px", border: "none", borderRadius: "8px", cursor: "pointer", width: "100%", fontSize: "16px", marginTop: "12px" },
};

export default Cart;