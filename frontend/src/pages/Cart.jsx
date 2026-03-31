import React, { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cart, setCart] = useState(null);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3000/cart", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart(res.data.cart);
    } catch (error) {
      console.log(error);
    }
  };

  const removeItem = async (productId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete("http://localhost:3000/removefromcart", {
        data: { productId },
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Item removed ❌");
      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const placeOrder = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:3000/order",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Order placed successfully 🎉");
      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>My Cart</h2>

        {!cart || cart.products.length === 0 ? (
          <p style={styles.empty}>Cart is empty</p>
        ) : (
          <>
            {cart.products.map((item) => (
              <div key={item.product._id} style={styles.card}>
                <h3 style={styles.productName}>{item.product.productName}</h3>
                <p style={styles.price}>₹{item.product.price}</p>
                <p style={styles.text}>Quantity: {item.quantity}</p>

                <button
                  style={styles.removeBtn}
                  onClick={() => removeItem(item.product._id)}
                >
                  Remove
                </button>
              </div>
            ))}

            <button style={styles.orderBtn} onClick={placeOrder}>
              Place Order
            </button>
          </>
        )}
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
    alignItems: "flex-start",
    padding: "30px",
  },
  container: {
    width: "600px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    padding: "25px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#111",
  },
  empty: {
    textAlign: "center",
    color: "#555",
    fontSize: "16px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "6px",
    padding: "15px",
    marginBottom: "15px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  productName: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "8px",
    color: "#007BFF",
  },
  price: {
    fontSize: "16px",
    marginBottom: "8px",
    color: "#333",
  },
  text: {
    fontSize: "14px",
    marginBottom: "10px",
    color: "#555",
  },
  removeBtn: {
    padding: "8px 12px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "background-color 0.3s ease, transform 0.2s ease",
  },
  orderBtn: {
    padding: "12px 18px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "20px",
    width: "100%",
    transition: "background-color 0.3s ease, transform 0.2s ease",
  },
};

styles.removeBtn[":hover"] = {
  backgroundColor: "#c82333",
  transform: "translateY(-2px)",
};
styles.orderBtn[":hover"] = {
  backgroundColor: "#006400",
  transform: "translateY(-2px)",
};

export default Cart;