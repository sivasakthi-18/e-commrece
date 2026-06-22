import { useEffect, useState } from "react";
import API from "../api/axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/orders/my").then((res) => setOrders(res.data));
  }, []);

  return (
    <div style={styles.container}>
      <h2>My Orders 📦</h2>
      {orders.length === 0 ? (
        <p>No orders yet!</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} style={styles.card}>
            <p><b>Order ID:</b> {order._id}</p>
            <p><b>Total:</b> ₹{order.totalAmount}</p>
            <p><b>Status:</b> <span style={styles.status}>{order.status}</span></p>
            <p><b>Date:</b> {new Date(order.createdAt).toLocaleDateString()}</p>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  container: { padding: "24px", maxWidth: "600px", margin: "0 auto" },
  card: { background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: "16px" },
  status: { color: "#1a1a2e", fontWeight: "bold", textTransform: "capitalize" },
};

export default Orders;