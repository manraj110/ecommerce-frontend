import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartPage() {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);

  const totalPrice = cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  // Styles
  const containerStyle = {
    padding: "2rem",
    maxWidth: "800px",
    margin: "0 auto",
  };
  const itemStyle = {
    borderBottom: "1px solid #ccc",
    padding: "1rem 0",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };
  const quantityControlsStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  };
  const quantityButtonStyle = { padding: "0.2rem 0.5rem", cursor: "pointer" };
  const removeButtonStyle = {
    padding: "0.3rem 0.8rem",
    border: "none",
    background: "#dc3545",
    color: "white",
    borderRadius: "4px",
    cursor: "pointer",
    marginLeft: "1rem",
  };
  const totalStyle = {
    marginTop: "2rem",
    textAlign: "right",
    fontSize: "1.5rem",
    fontWeight: "bold",
  };

  return (
    <div style={containerStyle}>
      <h1>Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item._id} style={itemStyle}>
              <div>
                <p style={{ margin: 0, fontWeight: "bold" }}>{item.name}</p>
                <div style={quantityControlsStyle}>
                  <span>Quantity:</span>
                  <button
                    style={quantityButtonStyle}
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    style={quantityButtonStyle}
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div>
                <span>Rs{(item.price * item.quantity).toFixed(2)}</span>
                <button
                  style={removeButtonStyle}
                  onClick={() => removeFromCart(item._id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div style={totalStyle}>Total: Rs{totalPrice.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
