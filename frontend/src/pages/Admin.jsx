import React, { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [orders, setOrders] = useState([]);
  const [product, setProduct] = useState({
    productName: "",
    price: "",
    description: "",
    category: "",
    image: "",
    stock: ""
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3000/admin/orders", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data.orders);
    } catch (error) {
      console.log(error);
    }
  };

  const addProduct = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:3000/addproduct", product, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert("Product added ✅");
      setProduct({
        productName: "",
        price: "",
        description: "",
        category: "",
        image: "",
        stock: ""
      });
    } catch (error) {
      console.log(error);
      alert("Error ❌");
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:3000/admin/order/${orderId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Status updated ✅");
      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>Admin Panel</h2>

        <div style={styles.section}>
          <h3 style={styles.subtitle}>Add Product</h3>
          <div style={styles.form}>
            <input
              placeholder="Name"
              value={product.productName}
              onChange={(e) =>
                setProduct({ ...product, productName: e.target.value })
              }
              style={styles.input}
            />
            <input
              placeholder="Price"
              value={product.price}
              onChange={(e) =>
                setProduct({ ...product, price: e.target.value })
              }
              style={styles.input}
            />
            <input
              placeholder="Description"
              value={product.description}
              onChange={(e) =>
                setProduct({ ...product, description: e.target.value })
              }
              style={styles.input}
            />
            <input
              placeholder="Category"
              value={product.category}
              onChange={(e) =>
                setProduct({ ...product, category: e.target.value })
              }
              style={styles.input}
            />
            <input
              placeholder="Image URL"
              value={product.image}
              onChange={(e) =>
                setProduct({ ...product, image: e.target.value })
              }
              style={styles.input}
            />
            <input
              placeholder="Stock"
              value={product.stock}
              onChange={(e) =>
                setProduct({ ...product, stock: e.target.value })
              }
              style={styles.input}
            />
            <button onClick={addProduct} style={styles.button}>
              Add Product
            </button>
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.subtitle}>All Orders</h3>
          {orders.map((order) => (
            <div key={order._id} style={styles.card}>
              <p>
                <b>User:</b> {order.user?.email}
              </p>
              <p>
                <b>Total:</b> ₹{order.totalPrice}
              </p>
              <p>
                <b>Status:</b> {order.status}
              </p>
              <select
                style={styles.select}
                onChange={(e) => updateStatus(order._id, e.target.value)}
              >
                <option>Change Status</option>
                <option value="Pending">Pending</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
              </select>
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
    alignItems: "flex-start"
  },
  container: {
    width: "800px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    padding: "30px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#111"
  },
  subtitle: {
    marginBottom: "10px",
    color: "#333"
  },
  section: {
    marginBottom: "30px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  input: {
    padding: "10px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    outline: "none",
    transition: "border-color 0.3s ease"
  },
  button: {
    padding: "12px",
    backgroundColor: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "15px",
    transition: "background-color 0.3s ease, transform 0.2s ease"
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "6px",
    padding: "15px",
    marginBottom: "15px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  },
  select: {
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    marginTop: "10px",
    cursor: "pointer"
  }
};

export default Admin;