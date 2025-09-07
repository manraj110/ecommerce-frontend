import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom"; // 1. Import Link
import { loginUser } from "../api/auth";
import { AuthContext } from "../context/AuthContext";

function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await loginUser(formData);
      login(response.data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    }
  };

  // Styles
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
    background: "#28a745",
    color: "white",
    border: "none",
    cursor: "pointer",
  };
  const messageStyle = { textAlign: "center" };
  const signupLinkStyle = { ...messageStyle, marginTop: "1rem" };

  return (
    <div>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2>Login</h2>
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
          Login
        </button>
        {error && <p style={{ ...messageStyle, color: "red" }}>{error}</p>}
      </form>
      {/* 2. Add the link to the signup page */}
      <p style={signupLinkStyle}>
        Don't have an account? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}

export default LoginPage;
