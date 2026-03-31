import React, { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3000/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data.orders);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>My Orders</h2>

        {orders.length === 0 ? (
          <p style={styles.empty}>No orders found</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} style={styles.card}>
              <h3 style={styles.orderId}>Order ID: {order._id}</h3>
              <p style={styles.text}><b>Total:</b> ₹{order.totalPrice}</p>
              <p style={styles.text}><b>Status:</b> {order.status}</p>

              <h4 style={styles.subtitle}>Items:</h4>
              {order.items.map((item) => (
                <div key={item._id} style={styles.item}>
                  <p style={styles.itemText}>{item.product.productName}</p>
                  <p style={styles.itemText}>Qty: {item.quantity}</p>
                </div>
              ))}
            </div>
          ))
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
    width: "700px",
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
    marginBottom: "20px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  orderId: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#007BFF",
  },
  text: {
    fontSize: "15px",
    marginBottom: "8px",
    color: "#333",
  },
  subtitle: {
    marginTop: "10px",
    marginBottom: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#111",
  },
  item: {
    borderTop: "1px solid #eee",
    paddingTop: "8px",
    display: "flex",
    justifyContent: "space-between",
  },
  itemText: {
    fontSize: "14px",
    color: "#555",
  },
};

export default Orders;