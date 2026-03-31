import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:3000/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = async (productId) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first ❗");
        navigate("/login");
        return;
      }

      await axios.post(
        "http://localhost:3000/addtocart",
        { productId, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Added to cart ✅");
    } catch (error) {
      console.log(error);
      alert("Error adding to cart ❌");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>Products</h2>

        <div style={styles.grid}>
          {products.map((p) => (
            <div key={p._id} style={styles.card}>
              <h3
                style={styles.productName}
                onClick={() => navigate(`/product/${p._id}`)}
              >
                {p.productName}
              </h3>

              <p style={styles.price}>₹{p.price}</p>

              <button
                style={styles.button}
                onClick={() => addToCart(p._id)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "linear-gradient(135deg, #111, #333)",
    minHeight: "100vh",
    padding: "30px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  container: {
    width: "100%",
    maxWidth: "1000px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    padding: "30px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#111",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    textAlign: "center",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "pointer",
  },
  productName: {
    cursor: "pointer",
    color: "#007BFF",
    marginBottom: "10px",
    fontSize: "18px",
    fontWeight: "bold",
  },
  price: {
    fontSize: "16px",
    marginBottom: "15px",
    color: "#333",
  },
  button: {
    padding: "10px 15px",
    backgroundColor: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "background-color 0.3s ease, transform 0.2s ease",
  },
};

styles.card[":hover"] = {
  transform: "translateY(-5px)",
  boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
};
styles.button[":hover"] = {
  backgroundColor: "#007BFF",
  transform: "translateY(-2px)",
};

export default Home;