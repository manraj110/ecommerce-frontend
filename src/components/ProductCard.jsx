import React, { useContext } from "react"; // 1. Import useContext
import { CartContext } from "../context/CartContext"; // 2. Import our CartContext

function ProductCard({ item }) {
  // 3. Get the addToCart function from our context
  const { addToCart } = useContext(CartContext);

  const cardStyle = {
    border: "1px solid #eee",
    borderRadius: "8px",
    padding: "1rem",
    width: "300px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  };

  const imgStyle = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "4px",
  };

  const buttonStyle = {
    padding: "0.5rem 1rem",
    marginTop: "1rem",
    border: "none",
    background: "#007bff",
    color: "white",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  return (
    <div style={cardStyle}>
      <div>
        <img src={item.imageUrl} alt={item.name} style={imgStyle} />
        <h3>{item.name}</h3>
        <p style={{ color: "#555" }}>{item.category}</p>
        <p style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
          Rs{item.price.toFixed(2)}
        </p>
      </div>
      {/* 4. Add the button with an onClick handler */}
      <button style={buttonStyle} onClick={() => addToCart(item)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
