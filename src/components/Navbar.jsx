import { Link, useNavigate } from "react-router-dom";
import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { cartItems } = useContext(CartContext);
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    background: "#fff",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };
  const linkStyle = {
    textDecoration: "none",
    color: "#333",
    margin: "0 1rem",
    fontWeight: "bold",
    cursor: "pointer",
  };
  const logoStyle = { ...linkStyle, fontSize: "1.5rem" };
  const buttonStyle = {
    ...linkStyle,
    background: "none",
    border: "none",
    padding: 0,
    fontFamily: "inherit",
    fontSize: "inherit",
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={logoStyle}>
        ShopSphere
      </Link>
      <div>
        <Link to="/" style={linkStyle}>
          Home
        </Link>
        <Link to="/cart" style={linkStyle}>
          Cart ({cartItems.length})
        </Link>
        {isAuthenticated ? (
          <button onClick={handleLogout} style={buttonStyle}>
            Logout
          </button>
        ) : (
          <Link to="/login" style={linkStyle}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
