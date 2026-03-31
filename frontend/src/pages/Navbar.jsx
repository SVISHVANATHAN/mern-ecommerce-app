import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("Logged out");
    navigate("/login");
  };

  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 24px",
      backgroundColor: "#111",
      color: "#fff",
      boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
      position: "sticky",
      top: 0,
      zIndex: 1000,
    },
    logo: {
      fontSize: "1.5rem",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "transform 0.2s ease",
    },
    links: {
      display: "flex",
      gap: "12px",
    },
    button: {
      background: "transparent",
      border: "1px solid #fff",
      padding: "8px 14px",
      borderRadius: "4px",
      color: "#fff",
      fontSize: "0.95rem",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    buttonHover: {
      backgroundColor: "#fff",
      color: "#111",
      transform: "translateY(-2px)",
    },
  };

  return (
    <div style={styles.navbar}>

      <h2
        style={styles.logo}
        onClick={() => navigate("/")}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        🛍️ MyShop
      </h2>

      <div style={styles.links}>
        <button
          style={styles.button}
          onMouseEnter={(e) =>
            Object.assign(e.target.style, styles.buttonHover)
          }
          onMouseLeave={(e) => Object.assign(e.target.style, styles.button)}
          onClick={() => navigate("/")}
        >
          Home
        </button>

        {token && (
          <>
            <button
              style={styles.button}
              onMouseEnter={(e) =>
                Object.assign(e.target.style, styles.buttonHover)
              }
              onMouseLeave={(e) => Object.assign(e.target.style, styles.button)}
              onClick={() => navigate("/cart")}
            >
              Cart 🛒
            </button>
            <button
              style={styles.button}
              onMouseEnter={(e) =>
                Object.assign(e.target.style, styles.buttonHover)
              }
              onMouseLeave={(e) => Object.assign(e.target.style, styles.button)}
              onClick={() => navigate("/orders")}
            >
              Orders 📦
            </button>
          </>
        )}

        {user?.role === "admin" && (
          <button
            style={styles.button}
            onMouseEnter={(e) =>
              Object.assign(e.target.style, styles.buttonHover)
            }
            onMouseLeave={(e) => Object.assign(e.target.style, styles.button)}
            onClick={() => navigate("/admin")}
          >
            Admin 👨‍💼
          </button>
        )}

        {!token ? (
          <button
            style={styles.button}
            onMouseEnter={(e) =>
              Object.assign(e.target.style, styles.buttonHover)
            }
            onMouseLeave={(e) => Object.assign(e.target.style, styles.button)}
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        ) : (
          <button
            style={styles.button}
            onMouseEnter={(e) =>
              Object.assign(e.target.style, styles.buttonHover)
            }
            onMouseLeave={(e) => Object.assign(e.target.style, styles.button)}
            onClick={handleLogout}
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

export default Navbar;