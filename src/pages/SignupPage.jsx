import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";

function SignupPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await registerUser(formData);
      setSuccess("Registration successful! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    }
  };

  // Basic inline styles
  const formStyle = {
    display: "flex",
    flexDirection: "column",
    width: "300px",
    margin: "5rem auto",
    gap: "1rem",
  };
  const inputStyle = { padding: "0.5rem" };
  const buttonStyle = {
    padding: "0.5rem",
    background: "#007bff",
    color: "white",
    border: "none",
    cursor: "pointer",
  };
  const messageStyle = { textAlign: "center" };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h2>Sign Up</h2>
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        style={inputStyle}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        style={inputStyle}
        required
      />
      <button type="submit" style={buttonStyle}>
        Sign Up
      </button>
      {error && <p style={{ ...messageStyle, color: "red" }}>{error}</p>}
      {success && <p style={{ ...messageStyle, color: "green" }}>{success}</p>}
    </form>
  );
}

export default SignupPage;
