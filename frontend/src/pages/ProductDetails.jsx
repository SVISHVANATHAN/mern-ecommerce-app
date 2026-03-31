import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/product/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first ❗");
        return;
      }

      await axios.post(
        "http://localhost:3000/addtocart",
        { productId: id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Added to cart ✅");
    } catch (error) {
      alert("Error ❌");
    }
  };

  if (!product) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {product.image && (
          <img
            src={product.image}
            alt={product.productName}
            style={styles.image}
          />
        )}

        <h2 style={styles.title}>{product.productName}</h2>
        <p style={styles.price}>₹{product.price}</p>
        <p style={styles.text}><b>Description:</b> {product.description}</p>
        <p style={styles.text}><b>Category:</b> {product.category}</p>
        <p style={styles.text}><b>Stock:</b> {product.stock}</p>

        <button onClick={addToCart} style={styles.button}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "linear-gradient(135deg, #111, #333)",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
  },
  card: {
    width: "400px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    padding: "25px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "250px",
    height: "auto",          
    maxHeight: "400px",      
    objectFit: "contain",
    borderRadius: "8px",
    marginBottom: "15px",
  },
  title: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#111",
  },
  price: {
    fontSize: "20px",
    color: "#007BFF",
    marginBottom: "15px",
  },
  text: {
    fontSize: "15px",
    marginBottom: "8px",
    color: "#333",
  },
  button: {
    marginTop: "15px",
    padding: "12px 18px",
    backgroundColor: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "background-color 0.3s ease, transform 0.2s ease",
  },
};

styles.button[":hover"] = {
  backgroundColor: "#007BFF",
  transform: "translateY(-2px)",
};

export default ProductDetails;