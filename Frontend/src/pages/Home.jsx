import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to 🛒 ShopEasy</h1>
      <p style={styles.subtitle}>Find the best products at the best prices</p>
      <Link to="/products" style={styles.btn}>Shop Now</Link>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "80vh",
    textAlign: "center",
  },
  title: { fontSize: "42px", marginBottom: "16px" },
  subtitle: { fontSize: "18px", color: "#555", marginBottom: "24px" },
  btn: {
    backgroundColor: "#1a1a2e",
    color: "white",
    padding: "12px 28px",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "16px",
  },
};

export default Home;